import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema({
  _id: { type: Number, required: true }, // Using LeetCode/Roadmap IDs
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  url: String,
  topic_name: { type: String, required: true },
  category_name: { type: String, required: true }
});

export const ProblemModel = mongoose.model('Problem', problemSchema);

export interface Problem {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  url?: string;
  topic_name: string;
  category_name: string;
}
