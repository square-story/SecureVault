import { File, IFile } from '@/models/file.model';

export class FileRepository {
    public async create(data: Partial<IFile>): Promise<IFile> {
        return File.create(data);
    }

    public async findByFileKey(fileKey: string): Promise<IFile | null> {
        return File.findOne({ fileKey });
    }

    public async findById(id: string): Promise<IFile | null> {
        return File.findById(id);
    }

    public async findByUserId(userId: string): Promise<IFile[]> {
        return File.find({ userId }).sort({ uploadedAt: -1 });
    }

    public async deleteById(id: string): Promise<IFile | null> {
        return File.findByIdAndDelete(id);
    }
}

export const fileRepository = new FileRepository();
