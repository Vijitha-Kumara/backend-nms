import { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';

type AuthPayload = {
  userId: string;
  role: string;
  iat?: number;
  exp?: number;
};

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token missing' });
  }

  const token = authHeader.split(' ')[1];
  return jwt.verify(
    token,
    process.env.JWT_SECRET || 'secret_key',
    (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
      }

      (req as Request & { user?: AuthPayload }).user = decoded as AuthPayload;
      return next();
    }
  );
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as Request & { user?: AuthPayload }).user;
    if (!user?.role || !roles.includes(user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    return next();
  };
};
