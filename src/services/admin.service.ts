import { UserProgressModel } from '../models/index.js';

export class AdminService {
  static async getAllUsersProgress() {
    // Find all progress and populate user details if needed
    // For now, mirroring previous behavior which returned user_id, updated_at, topics
    // In our new schema, we return an array of user progress
    
    const progress = await UserProgressModel.find().lean();
    
    // Group by user_id to match expected structure if necessary, 
    // or just return raw data and update controller
    return progress;
  }
}
