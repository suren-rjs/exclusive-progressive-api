import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, User, UserModel } from '../models/index.js';
import { redisClient } from '../config/redis.js';
import { config } from '../config/env.js';
import { LoggerService } from '../services/logger.service.js';

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Get the token from various possible sources
  let token = req.cookies?.[config.COOKIE_NAME];

  // Fallback 1: Manual parsing of the Cookie header (if cookie-parser fails or is bypassed)
  if (!token && req.headers.cookie) {
    const cookies = req.headers.cookie.split(';').reduce((acc: any, curr) => {
      const [key, value] = curr.trim().split('=');
      if (key && value) acc[key] = value;
      return acc;
    }, {});
    token = cookies[config.COOKIE_NAME];
  }

  // Fallback 2: Check Authorization header
  if (!token) {
    const authHeader = req.headers['authorization'];
    token = authHeader && authHeader.split(' ')[1];
  }

  if (!token) {
    await LoggerService.warn('Authentication failed: No token found', {
      headers: req.headers,
      cookies: req.cookies,
      path: req.path,
      method: req.method
    });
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
      await LoggerService.error('Auth failure: Invalid token payload', { decoded, path: req.path });
      return res.status(403).json({ error: 'Invalid session structure.' });
    }

    // 4. Fetch and validate user information from the database
    const dbUser = await UserModel.findById(decoded.id).lean();

    if (!dbUser) {
      await LoggerService.error('Auth failure: User not found in DB', { userId: decoded.id, path: req.path });
      return res.status(403).json({ error: 'User associated with this session no longer exists.' });
    }

    // 5. Map MongoDB _id to standard id and attach to request
    const user = { ...dbUser, id: dbUser._id };

    // 6. Cache the validated user in Redis for future requests (1 hour)
    await redisClient.setEx(`auth:${token}`, 3600, JSON.stringify(user));

    req.user = user as User;
    next();
  } catch (err) {    
    await LoggerService.error('Auth failure: JWT verification failed', { 
      error: err instanceof Error ? err.message : err,
      path: req.path 
    });
    res.status(403).json({ error: 'Session has expired or is invalid.' });
  }
};
