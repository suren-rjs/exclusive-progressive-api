import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Using Google sub or custom ID
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  full_name: String,
  avatar_url: String,
  last_login: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
}, { timestamps: true });

userSchema.index({ _id: 1 });

export const UserModel = mongoose.model('User', userSchema);

export interface User {
  _id: string;
  email: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  created_at?: Date;
  last_login?: Date;
}
