import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '@/utils/AppError';
import { userRepository } from '@/repositories/user.repository';
import { IUser } from '@/models/user.model';

export interface AuthRequest extends Request {
    user?: IUser;
}

export const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.jwt;

        if (!token) {
            throw new AppError('Unauthorized: No token provided', 401);
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET) as { id: string };

        const user = await userRepository.findById(decoded.id);

        if (!user) {
            throw new AppError('Unauthorized: User not found', 401);
        }

        req.user = user;
        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            next(new AppError('Unauthorized: Invalid token', 401));
        } else {
            next(error);
        }
    }
};
