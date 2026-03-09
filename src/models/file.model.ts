import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from './user.model';

export interface IFile extends Document {
    userId: mongoose.Types.ObjectId | IUser | string;
    fileKey: string;
    originalName: string;
    size: number;
    mimeType: string;
    uploadedAt: Date;
}

const fileSchema = new Schema<IFile>(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        fileKey: { type: String, required: true, unique: true },
        originalName: { type: String, required: true },
        size: { type: Number, required: true },
        mimeType: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const File = mongoose.model<IFile>('File', fileSchema);
