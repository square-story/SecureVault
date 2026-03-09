import { Request, Response, NextFunction } from 'express';
import { fileService } from '@/services/file.service';
import { AuthRequest } from '@/middlewares/auth.middleware';
import mongoose from 'mongoose';

export class FileController {
    public async getUploadUrl(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const { fileName, fileType } = req.body;
            const userId = (req.user!._id as mongoose.Types.ObjectId).toString();

            const result = await fileService.generateUploadUrl(userId, fileName, fileType);

            res.status(200).json({
                success: true,
                message: 'Upload URL generated',
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    public async confirmUpload(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const { fileKey, fileName, size } = req.body;
            const userId = (req.user!._id as mongoose.Types.ObjectId).toString();

            const file = await fileService.confirmUpload(userId, fileKey, fileName, size);

            res.status(201).json({
                success: true,
                message: 'File upload confirmed',
                data: file,
            });
        } catch (error) {
            next(error);
        }
    }

    public async getDownloadUrl(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const fileId = req.params.id as string;
            const userId = (req.user!._id as mongoose.Types.ObjectId).toString();

            const result = await fileService.generateDownloadUrl(userId, fileId);

            res.status(200).json({
                success: true,
                message: 'Download URL generated',
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    public async listFiles(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = (req.user!._id as mongoose.Types.ObjectId).toString();
            const files = await fileService.getUserFiles(userId);

            res.status(200).json({
                success: true,
                message: 'Files retrieved successfully',
                data: files,
            });
        } catch (error) {
            next(error);
        }
    }

    public async deleteFile(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const fileId = req.params.id as string;
            const userId = (req.user!._id as mongoose.Types.ObjectId).toString();

            await fileService.deleteFile(userId, fileId);

            res.status(200).json({
                success: true,
                message: 'File deleted successfully',
                data: null,
            });
        } catch (error) {
            next(error);
        }
    }
}

export const fileController = new FileController();
