import { Response } from 'express';

export interface AppError extends Error {
  status?: number;
}

export const errorHandler = (err: AppError, res: Response) => {
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
};