import mongoose from 'mongoose';
import { env } from '@/config/env';

export const connectDB = async () => {
    try {
        const mongoUri = env.MONGO_URI;
        const conn = await mongoose.connect(mongoUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error: any) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};
