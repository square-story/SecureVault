import { PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { s3Client } from '@/config/s3';
import { env } from '@/config/env';

export class S3Service {
    private bucketName: string;

    constructor() {
        if (!env.AWS_BUCKET_NAME) {
            throw new Error('AWS_BUCKET_NAME is not defined in environment variables');
        }
        this.bucketName = env.AWS_BUCKET_NAME;
    }

    public async generatePresignedUploadUrl(fileKey: string, mimeType: string): Promise<string> {
        const command = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
            ContentType: mimeType,
        });

        // URL expires in 60 seconds
        return getSignedUrl(s3Client, command, { expiresIn: 60 });
    }

    public async generatePresignedDownloadUrl(fileKey: string): Promise<string> {
        const command = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
        });

        // URL expires in 5 minutes (300 seconds)
        return getSignedUrl(s3Client, command, { expiresIn: 300 });
    }

    public async deleteFile(fileKey: string): Promise<void> {
        const command = new DeleteObjectCommand({
            Bucket: this.bucketName,
            Key: fileKey,
        });

        await s3Client.send(command);
    }
}

export const s3Service = new S3Service();
