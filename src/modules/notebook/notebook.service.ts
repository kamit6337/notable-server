import type { Request, Response, NextFunction, RequestHandler } from "express";
import { notebookRepository } from "./notebook.db.js";
import {
  CreateNotebookZodSchemaType,
  DeleteNotebookZodSchemaType,
  UpdateNotebookZodSchemaType,
} from "./notebook.request.js";
import sendValidatedResponse from "@/utils/sendValidatedResponse.js";
import {
  createNotebookResponseSchema,
  getNotebooksResponseSchema,
  updateNotebookResponseSchema,
} from "./notebook.response.js";
import AppError from "@/config/app-error.js";

class NotebookService {
  async changeDefaultNotebook(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { primaryId, changeToId },
    } = req;

    if (primaryId === changeToId) {
      throw new AppError("Selected notebook is already primary", 400);
    }

    await notebookRepository.updatePrimaryNotebook(
      userId,
      primaryId as string,
      changeToId as string,
    );

    res.json({
      message: "Primary Notebook Changed",
    });
  }

  async updateNotebook(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { id, title, primary, shortcut },
    } = req as unknown as UpdateNotebookZodSchemaType;

    const notebook = await notebookRepository.updateNotebook(userId, {
      id,
      title,
      primary,
      shortcut,
    });

    sendValidatedResponse(res, updateNotebookResponseSchema, notebook);
  }

  async deleteNotebook(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      query: { id: notebookId },
    } = req as unknown as DeleteNotebookZodSchemaType;

    await notebookRepository.deleteNotebook(userId, notebookId);

    res.json({
      message: "Notebook Deleted Successfully",
    });
  }

  async createNotebook(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { title },
    } = req as unknown as CreateNotebookZodSchemaType;

    const notebook = await notebookRepository.createNotebook(userId, title);

    sendValidatedResponse(res, createNotebookResponseSchema, notebook);
  }

  async getNotebooks(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const notebooks = await notebookRepository.getNotebookByUserId(userId);

    sendValidatedResponse(res, getNotebooksResponseSchema, notebooks);
  }
}

export const notebookService = new NotebookService();
