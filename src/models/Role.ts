import { Schema, model } from 'mongoose';
import IRole from '../interfaces/Role.interface';

const roleSchema = new Schema<IRole>(
  {
    name: { type: String, required: true, unique: true }, //Admin, User, etc.
    permissions: [{ type: String }], // Array of strings for permissions
    createdAt: { type: Number },
    updatedAt: { type: Number },
  },
  {
    timestamps: true,
  },
);

export const Role = model<IRole>('Role', roleSchema);
