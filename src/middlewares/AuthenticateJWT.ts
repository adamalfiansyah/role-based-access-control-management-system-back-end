import jwt, { JwtPayload } from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

export default async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      throw new Error('No token provided');
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_TOKEN_SECRET!,
    ) as JwtPayload;

    if (!decoded) {
      throw new Error('Invalid token');
    }

    req.user = { _id: decoded._id, roles: decoded.roles }; // Set user property with roles

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).send('Token expired, please login again');
    } else if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).send('Invalid token, please login again');
    } else if (error instanceof jwt.NotBeforeError) {
      res.status(401).send('Token not active yet, please wait');
    } else if (error instanceof Error) {
      res.status(401).send(error.message);
    }
  }
};
