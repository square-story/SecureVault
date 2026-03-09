import { User, IUser } from '@/models/user.model';

export class UserRepository {
    public async create(data: Partial<IUser>): Promise<IUser> {
        return User.create(data);
    }

    public async findByEmail(email: string): Promise<IUser | null> {
        return User.findOne({ email });
    }

    public async findById(id: string): Promise<IUser | null> {
        return User.findById(id);
    }
}

export const userRepository = new UserRepository();
