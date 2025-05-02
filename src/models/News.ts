// src/models/News.ts

import { Schema, model } from 'mongoose';
import INews from '../interfaces/News.interface';

const newsSchema = new Schema<INews>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    createdAt: { type: Number },
    updatedAt: { type: Number },
  },
  { timestamps: true },
);

export default model('News', newsSchema);
