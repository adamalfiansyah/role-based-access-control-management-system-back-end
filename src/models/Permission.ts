import { Schema, model } from 'mongoose';
import IPermission from '../interfaces/Permission.interface';

const permissionSchema = new Schema<IPermission>(
  {
    name: { type: String, unique: true, required: true }, // Admin, User, etc.
    createdAt: { type: Number },
    updatedAt: { type: Number },
  },
  {
    timestamps: true,
  },
);

export const Permission = model<IPermission>('Permission', permissionSchema);
