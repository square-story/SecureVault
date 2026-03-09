import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '@/repositories/user.repository';
import { AppError } from '@/utils/AppError';
import { IUser } from '@/models/user.model';

export class AuthService {
    private jwtSecret: string;

    constructor() {
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined in environment variables');
        }
        this.jwtSecret = process.env.JWT_SECRET;
    }

    public async register(email: string, password: string): Promise<{ user: IUser, token: string }> {
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new AppError('Email already in use', 400);
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await userRepository.create({ email, passwordHash });

        const token = this.generateToken((user._id as any).toString());
        return { user, token };
    }

    public async login(email: string, password: string): Promise<{ user: IUser, token: string }> {
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new AppError('Invalid email or password', 401);
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            throw new AppError('Invalid email or password', 401);
        }

        const token = this.generateToken((user._id as any).toString());
        return { user, token };
    }

    private generateToken(userId: string): string {
        // Token expires in 7 days
        return jwt.sign({ id: userId }, this.jwtSecret, { expiresIn: '7d' });
    }
}

export const authService = new AuthService();
