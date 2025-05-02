import Mongoose from 'mongoose';
import IRole from './Role.interface';

export default interface IUser {
  _id: Mongoose.Types.ObjectId;
  fullname: string;
  email: string;
  password: string;
  roles: IRole['_id'][];
  comparePassword(userInputPassword: string): Promise<boolean>;
  createdAt: number;
  updatedAt: number;
}
