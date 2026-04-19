import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, User, UserModel } from '../models/index.js';
import { redisClient } from '../config/redis.js';
import { config } from '../config/env.js';

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Get the token from various possible sources
  let token = req.cookies?.['auth_token'];

  // Fallback 1: Manual parsing of the Cookie header (if cookie-parser fails or is bypassed)
  if (!token && req.headers.cookie) {
    const cookies = req.headers.cookie.split(';').reduce((acc: any, curr) => {
      const [key, value] = curr.trim().split('=');
      acc[key] = value;
      return acc;
    }, {});
    token = cookies['auth_token'];
  }

  // Fallback 2: Check Authorization header
  if (!token) {
    const authHeader = req.headers['authorization'];
    token = authHeader && authHeader.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. No session found.' });
  }

  try {
    // 2. Check Redis for an active cached session first (Performance)
    const cachedUser = await redisClient.get(`auth:${token}`);
    if (cachedUser) {
      req.user = JSON.parse(cachedUser);
      return next();
    }

    // 3. Validate the JWT token signature and expiration
    const decoded: any = jwt.verify(token, config.JWT_SECRET);
    
    if (!decoded || !decoded.id) {
      console.error('[Auth] Token decoded but ID is missing', decoded);
      return res.status(403).json({ error: 'Invalid session structure.' });
    }

    // 4. Fetch and validate user information from the database
    const dbUser = await UserModel.findById(decoded.id).lean();

    if (!dbUser) {
      console.error(`[Auth] User ${decoded.id} from token not found in DB`);
      return res.status(403).json({ error: 'User associated with this session no longer exists.' });
    }

    // 5. Map MongoDB _id to standard id and attach to request
    const user = { ...dbUser, id: dbUser._id };

    // 6. Cache the validated user in Redis for future requests (1 hour)
    await redisClient.setEx(`auth:${token}`, 3600, JSON.stringify(user));

    req.user = user as User;
    next();
  } catch (err) {    
    console.error('[Auth] Session validation failed:', err instanceof Error ? err.message : err);
    res.status(403).json({ error: 'Session has expired or is invalid.' });
  }
};
