import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { InteractUpDatabase } from '../db/database.js';

export interface AuthTokenPayload {
  userId: string;
  email: string;
  role: 'member' | 'admin';
  name: string;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthTokenPayload;
}

export function getJwtSecret(): string {
  const configured = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production' && (!configured || configured.length < 32 || configured.includes('replace-with-strong'))) {
    throw new Error('Set JWT_SECRET to a unique random value of at least 32 characters in production.');
  }
  return configured || 'interactup-dev-secret-change-in-production';
}

export function signAuthToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' });
}

export function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const match = cookieHeader.split(';').find((c) => c.trim().startsWith('interactup_token='));
    if (match) return decodeURIComponent(match.split('=')[1].trim());
  }
  return null;
}

export function createAuthMiddleware(db: InteractUpDatabase) {
  const optionalAuth = (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const token = extractToken(req);
    if (token) {
      try {
        const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
        const fresh = db.findUserById(decoded.userId);
        if (fresh) {
          req.user = {
            userId: fresh.id,
            email: fresh.email,
            role: fresh.role,
            name: fresh.name,
          };
        }
      } catch {
        // ignore invalid optional token
      }
    }
    next();
  };

  const requireAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const token = extractToken(req);
    if (!token) {
      res.status(401).json({ ok: false, error: 'Authentication required' });
      return;
    }
    try {
      const decoded = jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
      const fresh = db.findUserById(decoded.userId);
      if (!fresh) {
        res.status(401).json({ ok: false, error: 'Session user no longer exists' });
        return;
      }
      req.user = {
        userId: fresh.id,
        email: fresh.email,
        role: fresh.role,
        name: fresh.name,
      };
      next();
    } catch {
      res.status(401).json({ ok: false, error: 'Invalid or expired token' });
    }
  };

  const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    requireAuth(req, res, () => {
      if (req.user?.role !== 'admin') {
        res.status(403).json({ ok: false, error: 'Admin privileges required' });
        return;
      }
      next();
    });
  };

  return { optionalAuth, requireAuth, requireAdmin };
}
