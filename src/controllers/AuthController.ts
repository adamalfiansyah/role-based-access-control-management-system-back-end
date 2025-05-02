import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import Jwt from '../utils/Jwt';
import jsonwebtoken from 'jsonwebtoken';

class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      const user = await User.findOne({ email: email });
      if (!user) {
        throw new Error('User not found');
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        throw new Error('Password is incorrect');
      }

      const payload = {
        _id: user._id,
      };

      const jwtAccess = new Jwt(
        process.env.JWT_ACCESS_TOKEN_SECRET!,
        process.env.JWT_ACCESS_TOKEN_LIFE!,
      );
      const accessToken = jwtAccess.generateToken(payload);

      const jwtRefresh = new Jwt(
        process.env.JWT_REFRESH_TOKEN_SECRET!,
        process.env.JWT_REFRESH_TOKEN_LIFE!,
      );
      const refreshToken = jwtRefresh.generateToken(payload);

      res.status(200).json({
        status: 'success',
        message: 'Login successful',
        _id: user._id,
        fullname: user.fullname,
        roles: user.roles,
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: process.env.JWT_ACCESS_TOKEN_LIFE!,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(401).json({ message: error.message });
      } else {
        res.status(401).json({ message: 'An unknown error occurred' });
      }
    }
  }

  async register(req: Request, res: Response) {
    try {
      const { fullname, email, password } = req.body;

      if (!fullname || !email || !password) {
        throw new Error('Fullname, email and password are required');
      }

      const existingUser = await User.findOne({ email: email });

      if (existingUser) {
        throw new Error('User already exists');
      }

      const user = new User({
        fullname: fullname,
        email: email,
        password: password,
      });
      await user.save();

      const payload = {
        _id: user._id,
      };

      const jwtAccess = new Jwt(
        process.env.JWT_ACCESS_TOKEN_SECRET!,
        process.env.JWT_ACCESS_TOKEN_LIFE!,
      );
      const accessToken = jwtAccess.generateToken(payload);

      const jwtRefresh = new Jwt(
        process.env.JWT_REFRESH_TOKEN_SECRET!,
        process.env.JWT_REFRESH_TOKEN_LIFE!,
      );
      const refreshToken = jwtRefresh.generateToken(payload);

      res.status(200).json({
        status: 'success',
        message: 'User registered successfully',
        user: {
          _id: user._id,
          fullname: user.fullname,
        },
        accessToken: accessToken,
        refreshToken: refreshToken,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      }
    }
  }

  // Route untuk refresh token
  async refreshToken(req: Request, res: Response) {
    try {
      if (!req.body) {
        throw new Error('Refresh token is required');
      }

      const { refreshToken } = req.body;

      //JWT verify
      const decodedToken = jsonwebtoken.verify(
        refreshToken,
        process.env.JWT_REFRESH_TOKEN_SECRET!,
      ) as jsonwebtoken.JwtPayload;

      if (!decodedToken) throw new Error('Invalid refresh token');

      const payload = {
        _id: decodedToken._id,
      };

      const jwtAccess = new Jwt(
        process.env.JWT_ACCESS_TOKEN_SECRET!,
        process.env.JWT_ACCESS_TOKEN_LIFE!,
      );
      const accessToken = jwtAccess.generateToken(payload);

      const jwtRefresh = new Jwt(
        process.env.JWT_REFRESH_TOKEN_SECRET!,
        process.env.JWT_REFRESH_TOKEN_LIFE!,
      );
      const newRefreshToken = jwtRefresh.generateToken(payload);

      res.status(200).json({
        status: 'success',
        message: 'Refresh token success',
        accessToken: accessToken,
        refreshToken: newRefreshToken,
        expiresIn: process.env.JWT_ACCESS_TOKEN_LIFE!,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(403).json({ message: error.message });
      }
    }
  }
}

export default new AuthController();
