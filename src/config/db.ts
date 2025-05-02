import mongoose from 'mongoose';
import dotenv from 'dotenv';

// const env = dotenv.config().parsed;

const connectDB = async () => {
  try {
    if (!process.env || !process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in the environment variables');
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      'authSource': 'admin',
      'user': process.env.MONGODB_USERNAME,
      'pass': process.env.MONGODB_PASSWORD
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;
