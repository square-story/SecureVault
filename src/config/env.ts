import { config } from 'dotenv';

config();

export const env = {
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID!,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY!,
    AWS_REGION: process.env.AWS_REGION!,
    AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME!,
    JWT_SECRET: process.env.JWT_SECRET!,
    MONGO_URI: process.env.MONGO_URI!,
    FRONTEND_URL: process.env.FRONTEND_URL!,
    NODE_ENV: process.env.NODE_ENV!,
    PORT: process.env.PORT!,
}