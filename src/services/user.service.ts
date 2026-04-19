import { UserModel } from '../models/index.js';
import { User } from '../models/index.js';

export class UserService {
  static async getUserProfile(userId: string) {
    return await UserModel.findById(userId);
  }

  static async getUserByEmail(email: string) {
    return await UserModel.findOne({ email });
  }

  static async updateUserProfile(userId: string, updates: any) {
    return await UserModel.findByIdAndUpdate(
      userId,
      { ...updates, updated_at: new Date() },
      { new: true }
    );
  }

  static async syncUser(user: any) {
    const { id, ...data } = user;
    return await UserModel.findByIdAndUpdate(
      id,
      { ...data, _id: id, updated_at: new Date() },
      { upsert: true, new: true }
    );
  }

  static async deleteUser(userId: string) {
    return await UserModel.findByIdAndDelete(userId);
  }
}
