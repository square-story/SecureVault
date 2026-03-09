import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from '@/config/db';
import { errorHandler } from '@/middlewares/error.middleware';
import { env } from '@/config/env';

import authRoutes from '@/routes/auth.routes';
import fileRoutes from '@/routes/file.routes';

const app = express();
const PORT = env.PORT;

// Middleware
app.use(cors({
    origin: env.FRONTEND_URL,
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);

// Global Error Handler
app.use(errorHandler);

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
