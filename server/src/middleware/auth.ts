import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string;
const COOKIE_NAME = process.env.COOKIE_NAME as string;

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies[COOKIE_NAME];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token', data: null });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Not authorized, token failed', data: null });
  }
};