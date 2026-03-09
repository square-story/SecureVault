import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/utils/AppError';

export const errorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = 500;
    let message = 'Internal Server Error';

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    } else if (err.name === 'ZodError') {
        statusCode = 400;
        message = 'Validation Error';
        // You could extract Zod issues here if desired
    } else if (err.message) {
        message = err.message; // Consider hiding this in production
    }

    res.status(statusCode).json({
        success: false,
        message,
        data: null,
    });
};
