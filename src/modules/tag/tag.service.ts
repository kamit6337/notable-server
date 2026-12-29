import type { Request, Response, NextFunction, RequestHandler } from "express";
import { tagRepository } from "./tag.db.js";

class TagService {
  async deleteTag(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      query: { id: tagId },
    } = req;

    await tagRepository.deleteTag(userId, tagId as string);

    res.json({
      message: "Tag Deleted Successfully",
    });
  }

  async updateTag(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { id, title },
    } = req;

    const tag = await tagRepository.updateTag(
      userId,
      id as string,
      title as string,
    );

    res.json(tag);
  }

  async createTag(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { title },
    } = req;

    const tag = await tagRepository.createTag(userId, title as string);

    res.json(tag);
  }

  async getTags(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const tags = await tagRepository.getTagsByUserId(userId);

    res.json(tags);
  }
}

export const tagService = new TagService();
