import Mongoose from 'mongoose';

export default interface INews {
  _id: Mongoose.Types.ObjectId;
  userId: Mongoose.Types.ObjectId;
  title: string;
  content: string;
  status: string; // 'draft' | 'published'
  createdAt: number;
  updatedAt: number;
}
