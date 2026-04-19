import { Request } from 'express';
import { User } from './user.model.js';

export interface AuthRequest extends Request {
  user?: User;
}
