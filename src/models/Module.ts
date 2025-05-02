import { Schema, model } from 'mongoose';
import Module from '../interfaces/Module.interface';

const moduleSchema = new Schema<Module>(
  {
    name: { type: String, required: true, unique: true }, //News, Event, etc.
    createdAt: { type: Number },
    updatedAt: { type: Number },
  },
  {
    timestamps: true,
  },
);

const Module = model<Module>('Module', moduleSchema);

export default Module;
