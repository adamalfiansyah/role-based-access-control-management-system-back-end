import Mongoose from 'mongoose';

export default interface IModule {
  _id: Mongoose.Types.ObjectId;
  name: string;
  createdAt: number;
  updatedAt: number;
}
