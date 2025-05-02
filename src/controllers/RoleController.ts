import { Request, Response } from 'express';
import { Role } from '../models/Role';
import { error } from 'console';

class RoleController {
  // GET /roles
  async index(req: Request, res: Response) {
    try {
      const roles = await Role.find();
      res.json({
        message: 'Roles found',
        total: roles.length,
        roles,
      });
    } catch (error) {
      console.error('Error [Role Controller]:' + error);
      res.status(500).json({ message: 'Failed to fetch roles' });
    }
  }

  // GET /roles/:id
  async show(req: Request, res: Response) {
    try {
      const role = await Role.findById(req.params.id);

      if (!role) {
        throw new Error('Role not found');
      }

      res.json({
        message: 'Roles found',
        role,
      });
    } catch (error) {
      console.error('Error [Role Controller]:' + error);
      if (error instanceof Error) {
        res.status(500).json({ message: error.message });
      } else {
        res.status(500).json({ message: 'Failed to fetch roles' });
      }
    }
  }

  // POST /roles
  async store(req: Request, res: Response) {
    try {
      const { name, permissions } = req.body;
      const newRole = new Role({
        name: name,
        permissions: permissions,
      });
      await newRole.save();

      res.status(201).json({
        message: 'Role created successfully',
        role: newRole,
      });
    } catch (error) {
      console.error('Error [Role Controller]:' + error);
      res.status(400).json({
        message: 'Error creating role',
      });
    }
  }

  // PUT /roles/:id
  async update(req: Request, res: Response) {
    try {
      const { name, permissions } = req.body;
      const updated = await Role.findByIdAndUpdate(
        req.params.id,
        {
          name: name,
          permissions: permissions,
        },
        {
          new: true,
        },
      );

      if (!updated) {
        res.status(404).json({ message: 'Role not found' });
        return;
      }

      res.status(200).json({
        role: updated,
        message: 'Role updated',
      });
    } catch (error) {
      res.status(400).json({ message: 'Failed to update role' });
    }
  }

  // DELETE /roles/:id
  async delete(req: Request, res: Response) {
    try {
      const deleted = await Role.findByIdAndDelete(req.params.id);

      if (!deleted) {
        res.status(404).json({ message: 'Role not found' });
        return;
      }

      res.status(200).json({
        message: 'Role deleted successfully',
        deleted,
      });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete role' });
    }
  }
}

export default new RoleController();
