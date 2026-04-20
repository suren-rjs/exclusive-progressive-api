import { UserModel } from '../models/index.js';
import { LoggerService } from './logger.service.js';

export class UserService {
  static async getUserProfile(userId: string) {
    try {
      return await UserModel.findById(userId);
    } catch (error) {
      await LoggerService.error('Error fetching user profile', { userId, error: error instanceof Error ? error.message : error });
      throw error;
    }
  }

  static async getUserByEmail(email: string) {
    return await UserModel.findOne({ email });
  }

  static async updateUserProfile(userId: string, updates: any) {
    try {
      const updatedUser = await UserModel.findByIdAndUpdate(
        userId,
        { ...updates, updated_at: new Date() },
        { new: true }
      );
      await LoggerService.info('User profile updated', { userId, updates });
      return updatedUser;
    } catch (error) {
      await LoggerService.error('Error updating user profile', { userId, error: error instanceof Error ? error.message : error });
      throw error;
    }
  }

  static async syncUser(user: any) {
    const { id, ...data } = user;
    try {
      const syncedUser = await UserModel.findByIdAndUpdate(
        id,
        { ...data, _id: id, updated_at: new Date() },
        { upsert: true, new: true }
      );
      await LoggerService.info('User synced from external provider', { userId: id, email: user.email });
      return syncedUser;
    } catch (error) {
      await LoggerService.error('Error syncing user', { userId: id, error: error instanceof Error ? error.message : error });
      throw error;
    }
  }

  static async deleteUser(userId: string) {
    try {
      const deletedUser = await UserModel.findByIdAndDelete(userId);
      await LoggerService.warn('User deleted', { userId });
      return deletedUser;
    } catch (error) {
      await LoggerService.error('Error deleting user', { userId, error: error instanceof Error ? error.message : error });
      throw error;
    }
  }
}
