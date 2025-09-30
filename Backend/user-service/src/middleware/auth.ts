import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthUser {
  id: string;
  username: string;
  role: string;
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const raw = req.header('Authorization')?.replace('Bearer ', '') || req.header('x-auth-token');
    if (!raw) return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    const decoded = jwt.verify(raw, process.env.JWT_SECRET as string) as AuthUser;
    req.user = decoded;
    next();
  } catch (e: any) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin role required' });
  next();
};




