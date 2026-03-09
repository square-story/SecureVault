import { z } from 'zod';

export const uploadUrlSchema = z.object({
    body: z.object({
        fileName: z.string().min(1),
        fileType: z.enum(['image/jpeg', 'image/png', 'application/pdf']),
    }),
});

export const confirmUploadSchema = z.object({
    body: z.object({
        fileKey: z.string().min(1),
        fileName: z.string().min(1),
        size: z.number().positive().max(5 * 1024 * 1024, { message: "File size exceeds 5MB limit" }),
    }),
});
