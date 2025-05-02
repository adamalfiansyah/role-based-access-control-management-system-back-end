import Mongoose from 'mongoose';

export default interface IRole {
  _id: Mongoose.Types.ObjectId;
  name: string;
  permissions: string[];
  createdAt: number;
  updatedAt: number;
}
