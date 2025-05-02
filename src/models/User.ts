import { Schema, model, Document } from 'mongoose';
import IUser from '../interfaces/User.interface';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

const env = dotenv.config();

const userSchema = new Schema<IUser>(
  {
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    roles: [{ type: Schema.Types.ObjectId, ref: 'Role' }],
    createdAt: { type: Number },
    updatedAt: { type: Number },
  },
  {
    timestamps: true,
  },
);

//Hash password sebelum disimpan
userSchema.pre<IUser>('save', async function (next) {
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err: any) {
    next(err);
  }
});

//Hash password sebelum update
userSchema.pre<IUser>('findOneAndUpdate', async function (next) {
  try {
    const update = (this as any).getUpdate();
    if (update.password) {
      const salt = await bcrypt.genSalt(10);
      update.password = await bcrypt.hash(update.password, salt);
    }
    next();
  } catch (err: any) {
    next(err);
  }
});

//Bandingkan password
userSchema.methods.comparePassword = async function (
  userInputPassword: string,
): Promise<boolean> {
  return bcrypt.compare(userInputPassword, this.password);
};

export const User = model<IUser>('User', userSchema);
