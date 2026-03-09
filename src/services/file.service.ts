import { fileRepository } from '@/repositories/file.repository';
import { s3Service } from '@/services/s3.service';
import { AppError } from '@/utils/AppError';
import { IFile } from '@/models/file.model';
import { v4 as uuidv4 } from 'uuid';

export class FileService {
    public async generateUploadUrl(userId: string, fileName: string, fileType: string) {
        // Sanitize file name and create a unique key
        const safeName = fileName.replace(/[^a-zA-Z0-9.\-_]/g, '');
        const fileKey = `uploads/${userId}/${uuidv4()}-${safeName}`;

        const uploadUrl = await s3Service.generatePresignedUploadUrl(fileKey, fileType);

        return { uploadUrl, fileKey };
    }

    public async confirmUpload(userId: string, fileKey: string, fileName: string, size: number): Promise<IFile> {
        // Check if fileKey already exists
        const existing = await fileRepository.findByFileKey(fileKey);
        if (existing) {
            throw new AppError('File already confirmed', 400);
        }

        const fileExt = fileName.split('.').pop()?.toLowerCase();
        let mimeType = 'application/octet-stream';
        if (fileExt === 'pdf') mimeType = 'application/pdf';
        else if (fileExt === 'png') mimeType = 'image/png';
        else if (fileExt === 'jpg' || fileExt === 'jpeg') mimeType = 'image/jpeg';

        const file = await fileRepository.create({
            userId,
            fileKey,
            originalName: fileName,
            size,
            mimeType,
        });

        return file;
    }

    public async generateDownloadUrl(userId: string, fileId: string) {
        const file = await fileRepository.findById(fileId);

        if (!file) {
            throw new AppError('File not found', 404);
        }

        if (file.userId.toString() !== userId) {
            throw new AppError('Forbidden: You do not own this file', 403);
        }

        const url = await s3Service.generatePresignedDownloadUrl(file.fileKey);
        return { url };
    }

    public async getUserFiles(userId: string): Promise<IFile[]> {
        return fileRepository.findByUserId(userId);
    }

    public async deleteFile(userId: string, fileId: string): Promise<void> {
        const file = await fileRepository.findById(fileId);

        if (!file) {
            throw new AppError('File not found', 404);
        }

        if (file.userId.toString() !== userId) {
            throw new AppError('Forbidden: You do not own this file', 403);
        }

        // Delete from S3
        await s3Service.deleteFile(file.fileKey);

        // Delete from DB
        await fileRepository.deleteById(fileId);
    }
}

export const fileService = new FileService();
