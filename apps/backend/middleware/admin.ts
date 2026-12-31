import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from 'db/client';

export async function adminMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    try {
        if (!authHeader) {
            return res.status(401).json({ message: 'Authorization header missing' });
        }
        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Token missing' });
        }
        const secret = process.env['USER_JWT_SECRET'];
        if (!secret) {
            return res.status(500).json({ message: 'JWT secret not configured' });
        }
        const decoded = jwt.verify(token, secret) as { userId: string };
        if (!decoded.userId) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        const user = await db.orm.public.User.where({ id: decoded.userId }).first();
        if (!user || !user.role || user.role !== 'Admin') {
            return res.status(403).json({ message: 'Access denied. Admins only.' });
        }
        req.userId = decoded.userId;
        next();

    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}