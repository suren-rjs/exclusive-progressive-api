import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema({
  user_id: { type: String, ref: 'User', required: true },
  problem_id: { type: Number, ref: 'Problem', required: true },
  solved: { type: Boolean, default: false },
  solved_at: { type: Date, default: Date.now }
});

userProgressSchema.index({ user_id: 1 });
userProgressSchema.index({ user_id: 1, problem_id: 1 }, { unique: true });

export const UserProgressModel = mongoose.model('UserProgress', userProgressSchema);

export interface UserProgress {
  user_id: string;
  problem_id: number;
  solved: boolean;
  solved_at: Date;
}
