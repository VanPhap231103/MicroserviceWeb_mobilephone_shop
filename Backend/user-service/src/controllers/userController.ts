import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { UserModel } from '../models/User';
import userService from '../services/userService';

export class UserControllerTS {
  login = async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body as { username?: string; password?: string };
      if (!username || !password) return res.status(400).json({ success: false, message: 'Username and password are required' });

      const user = await UserModel.findOne({ username, active: true }).populate('role_id', 'name');
      if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

      const allowPlain = process.env.ALLOW_PLAIN_PASSWORDS === 'true';
      const ok = allowPlain
        ? password === (user as any).password
        : await bcrypt.compare(password, user.password);
      if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });

      const jwtSecret: Secret = (process.env.JWT_SECRET || '') as Secret;
      const jwtOptions: SignOptions = { expiresIn: (process.env.JWT_EXPIRES_IN || '24h') as any };
      const token = jwt.sign({ id: user._id.toString(), username: user.username, role: (user as any).role_id.name }, jwtSecret, jwtOptions);
      const { password: _p, ...u } = (user.toObject() as any);
      return res.json({ success: true, message: 'Login successful', user: u, token });
    } catch (e: any) {
      return res.status(500).json({ success: false, message: e.message });
    }
  };
  // Below: expanded endpoints matching JS version
  register = async (req: Request, res: Response) => {
    try {
      const created = await userService.create(req.body);
      const jwtSecret: Secret = (process.env.JWT_SECRET || '') as Secret;
      const jwtOptions: SignOptions = { expiresIn: (process.env.JWT_EXPIRES_IN || '24h') as any };
      const token = jwt.sign({ id: created._id, username: created.username, role: created.role_name }, jwtSecret, jwtOptions);
      return res.status(201).json({ success: true, message: 'User created successfully', user: created, token });
    } catch (e: any) {
      return res.status(400).json({ success: false, message: e.message });
    }
  };

  getProfile = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.id;
      const user = await userService.findById(userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      return res.json({ success: true, user });
    } catch (e: any) {
      return res.status(500).json({ success: false, message: e.message });
    }
  };

  updateProfile = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.id;
      const user = await userService.update(userId, req.body);
      return res.json({ success: true, message: 'Profile updated successfully', user });
    } catch (e: any) {
      return res.status(400).json({ success: false, message: e.message });
    }
  };

  changePassword = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.id;
      const { currentPassword, newPassword } = req.body as any;
      await userService.changePassword(userId, currentPassword, newPassword);
      return res.json({ success: true, message: 'Password changed successfully' });
    } catch (e: any) {
      return res.status(400).json({ success: false, message: e.message });
    }
  };

  getAllUsers = async (req: Request, res: Response) => {
    try {
      const { page = 1, limit = 10, search = '' } = req.query as any;
      const result = await userService.getAll(parseInt(page), parseInt(limit), String(search));
      return res.json({ success: true, data: result.users, pagination: result.pagination });
    } catch (e: any) {
      return res.status(500).json({ success: false, message: e.message });
    }
  };

  getUserById = async (req: Request, res: Response) => {
    try {
      const user = await userService.findById(req.params.id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      return res.json({ success: true, user });
    } catch (e: any) {
      return res.status(500).json({ success: false, message: e.message });
    }
  };

  updateUser = async (req: Request, res: Response) => {
    try {
      const user = await userService.update(req.params.id, req.body);
      return res.json({ success: true, message: 'User updated successfully', user });
    } catch (e: any) {
      return res.status(400).json({ success: false, message: e.message });
    }
  };

  deleteUser = async (req: Request, res: Response) => {
    try {
      await userService.softDelete(req.params.id);
      return res.json({ success: true, message: 'User deleted successfully' });
    } catch (e: any) {
      return res.status(400).json({ success: false, message: e.message });
    }
  };
}

export default new UserControllerTS();



