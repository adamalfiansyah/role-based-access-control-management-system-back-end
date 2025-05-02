import { Request, Response } from 'express';
import { User } from '../models/User';

class UserController {
  async index(req: Request, res: Response) {
    try {
      const users = await User.find({})
        .populate('roles', '-_id -__v -createdAt -updatedAt')
        .select('-password');
      res.json({
        message: 'Users fetched successfully',
        total: users.length,
        users,
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async show(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.id).select('-password');

      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({
        message: 'User found',
        user,
      });
    } catch (error) {
      console.error('Update error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const userId = req.params.id;
      const { fullname, email, password, roles } = req.body;

      const updatedUser = await User.findOneAndUpdate(
        { _id: userId },
        {
          fullname: fullname,
          email: email,
          password: password,
          roles: roles,
        },
        { new: true },
      );

      if (!updatedUser) {
        res.status(404).json({ message: 'User not found' });
        return;
      }

      res.json({
        message: 'User updated',
        user: updatedUser,
      });
    } catch (error) {
      console.error('Update error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new UserController();
