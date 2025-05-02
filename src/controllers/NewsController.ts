import { Request, Response } from 'express';
import News from '../models/News';

export default {
  // Get All News
  async index(req: Request, res: Response) {
    try {
      const newsList = await News.find();
      res.json({
        message: 'News found',
        total: newsList.length,
        data: newsList,
      });
    } catch (error) {
      console.error('Error [News Controller]:' + error);
      res.status(500).json({
        message: 'Internal server error',
      });
    }
  },

  // Create News
  async store(req: Request, res: Response) {
    try {
      const { title, content, status } = req.body;

      const news = await News.create({
        userId: req.user._id,
        title: title,
        content: content,
        status: status,
      });

      res.status(201).json({
        message: 'News created',
        news,
      });
    } catch (error) {
      console.error('Error [News Controller]:' + error);
      res.status(500).json({
        message: 'Internal server error',
      });
    }
  },

  // Get Single News
  async show(req: Request, res: Response) {
    try {
      const news = await News.findById(req.params.id);

      if (!news) {
        res.status(404).json({
          message: 'News not found',
        });
        return;
      }

      res.json({
        message: 'News found',
        news,
      });
    } catch (error) {
      console.error('Error [News Controller]:' + error);
      res.status(500).json({
        message: 'Internal server error',
      });
    }
  },

  // Update News
  async update(req: Request, res: Response) {
    try {
      const { title, content, status } = req.body;

      const news = await News.findByIdAndUpdate(
        req.params.id,
        { title, content, status },
        { new: true },
      );

      if (!news) {
        res.status(404).json({
          message: 'News not found',
        });
        return;
      }

      res.json({ message: 'News updated', news });
    } catch (error) {
      console.error('Error [News Controller]:' + error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  // Delete News
  async delete(req: Request, res: Response) {
    try {
      const news = await News.findByIdAndDelete(req.params.id);

      if (!news) {
        res.status(404).json({ message: 'News not found' });
        return;
      }

      res.json({
        message: 'News deleted',
      });
    } catch (error) {
      console.error('Error [News Controller]:' + error);
      res.status(500).json({
        message: 'Internal server error',
      });
    }
  },
};
