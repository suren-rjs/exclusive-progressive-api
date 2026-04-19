import { Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { redisClient } from '../config/redis.js';
import { UserService } from '../services/user.service.js';
import { config } from '../config/env.js';

const client = new OAuth2Client(process.env.VITE_GOOGLE_CLIENT_ID);

export class AuthController {
  static async signInWithGoogle(req: Request, res: Response) {
    try {
      const { idToken } = req.body;

      if (!idToken) {
        return res.status(400).json({ error: 'ID Token required' });
      }

      // 1. Verify ID Token directly with Google to get user info
      const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.VITE_GOOGLE_CLIENT_ID
      });
      
      const payload = ticket.getPayload();
      if (!payload) {
        return res.status(401).json({ error: 'Invalid Google token payload' });
      }

      const { sub: googleId, email, name, picture } = payload;
      if (!email) {
          return res.status(400).json({ error: 'Email not provided by Google' });
      }

      const generatedUsername = email.split('@')[0];

      // 2. Sync User in our relational DB via UserService
      let user: any = await UserService.getUserByEmail(email);
      
      if (!user) {
          // Create new user record in our database
          user = await UserService.syncUser({
              id: googleId,
              email: email,
              username: generatedUsername,
              full_name: name,
              avatar_url: picture,
              last_login: new Date()
          });
      } else {
          // Update existing user
          user = await UserService.syncUser({
              id: user._id,
              email: email,
              username: user.username || generatedUsername,
              full_name: name,
              avatar_url: picture,
              last_login: new Date()
          });
      }

      if (!user) {
          return res.status(500).json({ error: 'Failed to manage user record' });
      }

      // 3. Generate our custom JWT for 12 hours
      const sessionToken = jwt.sign(
        { id: user._id, email: user.email, username: user.username },
        config.JWT_SECRET,
        { expiresIn: '12h' }
      );

      // 4. Set httpOnly cookie with our JWT
      const isProd = process.env.NODE_ENV === 'production';
      res.cookie('auth_token', sessionToken, {
        httpOnly: true,
        secure: isProd, // Only true in production (requires HTTPS)
        sameSite: isProd ? 'none' : 'lax', // 'lax' is fine for same-site localhost cross-port
        maxAge: 12 * 60 * 60 * 1000, // 12 hours
      });

      // 5. Cache user in Redis for session lookups (optional but faster)
      await redisClient.setEx(`auth:${sessionToken}`, 12 * 3600, JSON.stringify(user));

      res.json({
        user: {
          id: user._id,
          email: user.email,
          username: user.username,
          name: user.full_name,
          picture: user.avatar_url,
        }
      });
    } catch (err) {
      console.error('Sign in error:', err);
      res.status(500).json({ error: 'Internal server error during authentication' });
    }
  }

  static async logout(req: Request, res: Response) {
    const token = req.cookies['auth_token'];
    if (token) {
      await redisClient.del(`auth:${token}`);
    }
    res.clearCookie('auth_token');
    res.json({ success: true });
  }

  static async me(req: any, res: Response) {
    if (req.user) {
      const user = req.user;
      return res.json({
        user: {
          id: user._id, // Using the mapped 'id' from middleware
          email: user.email,
          username: user.username,
          name: user.full_name,
          picture: user.avatar_url,
        }
      });
    }
    res.status(401).json({ error: 'Unauthorized' });
  }
}
