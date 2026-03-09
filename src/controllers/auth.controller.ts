import { Request, Response, NextFunction } from 'express';
import { authService } from '@/services/auth.service';

export class AuthController {
    public async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const { user, token } = await authService.register(email, password);

            res.cookie('jwt', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: { id: (user._id as any).toString(), email: user.email },
            });
        } catch (error) {
            next(error);
        }
    }

    public async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const { user, token } = await authService.login(email, password);

            res.cookie('jwt', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            res.status(200).json({
                success: true,
                message: 'User logged in successfully',
                data: { id: (user._id as any).toString(), email: user.email },
            });
        } catch (error) {
            next(error);
        }
    }

    public async logout(req: Request, res: Response, next: NextFunction) {
        try {
            res.cookie('jwt', '', {
                httpOnly: true,
                expires: new Date(0)
            });

            res.status(200).json({
                success: true,
                message: 'User logged out successfully',
                data: null,
            });
        } catch (error) {
            next(error);
        }
    }
}

export const authController = new AuthController();
