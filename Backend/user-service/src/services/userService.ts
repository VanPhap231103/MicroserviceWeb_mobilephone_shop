import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel, IUser } from '../models/User';

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AuthResult {
  user: any;
  token: string;
}

export class UserService {
  private hashPassword = async (password: string): Promise<string> => {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  };

  private comparePassword = async (password: string, hashed: string): Promise<boolean> => {
    return bcrypt.compare(password, hashed);
  };

  private generateToken = (user: any): string => {
    return jwt.sign(
      { id: user._id?.toString?.() ?? user.id, username: user.username, role: user.role_id?.name || user.role_name },
      process.env.JWT_SECRET as string,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
  };

  async findByUsername(username: string): Promise<any | null> {
    const user = await UserModel.findOne({ username, active: true }).populate('role_id', 'name');
    return user ? { ...user.toObject(), role_name: (user as any).role_id?.name } : null;
  }

  async findByEmail(email: string): Promise<any | null> {
    const user = await UserModel.findOne({ email, active: true }).populate('role_id', 'name');
    return user ? { ...user.toObject(), role_name: (user as any).role_id?.name } : null;
  }

  async findById(id: string): Promise<any | null> {
    const user = await UserModel.findOne({ _id: id, active: true }).populate('role_id', 'name');
    return user ? { ...user.toObject(), role_name: (user as any).role_id?.name } : null;
  }

  async create(data: Partial<IUser>): Promise<any> {
    const { username, password, first_name, last_name, email, phone, role_id } = data;
    if (!username || !password || !first_name || !last_name || !email) {
      throw new Error('Missing required fields');
    }
    const existsUser = await this.findByUsername(username);
    if (existsUser) throw new Error('Username already exists');
    const existsEmail = await this.findByEmail(email);
    if (existsEmail) throw new Error('Email already exists');

    const hashed = await this.hashPassword(password);
    const user = await UserModel.create({ username, password: hashed, first_name, last_name, email, phone, role_id });
    return this.findById(user._id.toString());
  }

  async update(id: string, update: Partial<IUser>): Promise<any> {
    const allowed = ['first_name', 'last_name', 'email', 'phone', 'avatar'] as const;
    const payload: Record<string, unknown> = {};
    for (const k of allowed) if (update[k] !== undefined) payload[k] = update[k] as any;
    const user = await UserModel.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).populate('role_id', 'name');
    if (!user) throw new Error('User not found');
    return { ...user.toObject(), role_name: (user as any).role_id?.name };
  }

  async changePassword(id: string, currentPassword: string, newPassword: string): Promise<boolean> {
    const user = await UserModel.findById(id);
    if (!user) throw new Error('User not found');
    const ok = await this.comparePassword(currentPassword, user.password);
    if (!ok) throw new Error('Current password is incorrect');
    const hashed = await this.hashPassword(newPassword);
    await UserModel.findByIdAndUpdate(id, { password: hashed });
    return true;
  }

  async getAll(page = 1, limit = 10, search = ''): Promise<{ users: any[]; pagination: Pagination }> {
    const skip = (page - 1) * limit;
    const query: any = { active: true };
    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { first_name: { $regex: search, $options: 'i' } },
        { last_name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await UserModel.countDocuments(query);
    const users = await UserModel.find(query)
      .populate('role_id', 'name')
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    const formatted = users.map(u => ({ ...u.toObject(), role_name: (u as any).role_id?.name }));
    return { users: formatted, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }

  async softDelete(id: string): Promise<boolean> {
    const res = await UserModel.findByIdAndUpdate(id, { active: false }, { new: true });
    if (!res) throw new Error('User not found');
    return true;
  }

  async authenticate(username: string, password: string): Promise<AuthResult> {
    const userDoc = await UserModel.findOne({ username, active: true }).populate('role_id', 'name');
    if (!userDoc) throw new Error('Invalid credentials');
    const ok = await this.comparePassword(password, userDoc.password);
    if (!ok) throw new Error('Invalid credentials');
    const token = this.generateToken(userDoc as any);
    const { password: _p, ...user } = userDoc.toObject() as any;
    return { user, token };
  }
}

export default new UserService();


