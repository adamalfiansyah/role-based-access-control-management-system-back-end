import { Request, Response } from 'express';
import Module from '../models/Module';
import SnakeCase from '../utils/SnakeCase';

class ModuleController {
  async index(req: Request, res: Response) {
    try {
      const modules = await Module.find();

      const newModules = modules.map((module) => {
        return {
          _id: module._id,
          name: module.name,
          permissionCode: SnakeCase(module.name),
        };
      });

      res.json({
        message: 'Role found',
        total: modules.length,
        data: newModules,
      });
    } catch (err) {
      console.error('Error [Module Controller]:' + err); // Log the error for debugging
      res.status(500).json({ message: 'Error fetching role names' });
    }
  }

  async store(req: Request, res: Response) {
    try {
      const module = new Module({ name: req.body.name });
      await module.save();

      res.status(201).json({
        message: 'Create role name successfuly',
        module,
      });
    } catch (err) {
      console.error('Error [Module Controller]:' + err); // Log the error for debugging
      res.status(400).json({
        message: 'Error creating module',
      });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const module = await Module.findByIdAndDelete(req.params.id);

      if (!module) {
        throw new Error('Module not found');
      }

      res.json({
        message: 'Role name deleted',
        data: module,
      });
    } catch (err) {
      console.error('Error [Module Controller]:' + err); // Log the error for debugging
      res.status(500).json({ message: 'Error deleting role name' });
    }
  }
}

export default new ModuleController();
