import { ClientSession } from "mongoose";
import { NotebookModel } from "./notebook.model.js";
import { withTransaction } from "@/utils/withTransaction.js";
import { noteRepository } from "../note/note.db.js";
import { noteTagRepository } from "../note/note.tags.db.js";
import { UpdateNotebookType } from "./notebook.types.js";
import AppError from "@/config/app-error.js";

class NotebookRepository {
  async updatePrimaryNotebook(
    userId: string,
    primaryId: string,
    changeToId: string,
  ) {
    return withTransaction(async (session) => {
      // 1. Remove primary status from current notebook
      const oldPrimary = await NotebookModel.updateOne(
        {
          userId,
          _id: primaryId,
          primary: true,
        },
        {
          $set: { primary: false },
        },
        {
          session,
        },
      );

      if (oldPrimary.matchedCount !== 1) {
        throw new AppError("Current primary notebook not found", 404);
      }

      // 2. Assign primary status to selected notebook
      const newPrimary = await NotebookModel.updateOne(
        {
          userId,
          _id: changeToId,
          primary: false,
        },
        {
          $set: { primary: true },
        },
        { session },
      );

      if (newPrimary.matchedCount !== 1) {
        throw new AppError("Selected notebook not found", 404);
      }

      return "Primary Notebook Changed";
    });
  }

  async updateNotebook(userId: string, notebookObj: UpdateNotebookType) {
    return NotebookModel.findOneAndUpdate(
      {
        _id: notebookObj.id,
        userId,
      },
      {
        title: notebookObj.title,
        primary: notebookObj.primary,
        shortcut: notebookObj.shortcut,
      },
      {
        new: true,
      },
    );
  }

  async deleteNotebook(userId: string, notebookId: string) {
    return withTransaction(async (session) => {
      //   DELETE NOTEBOOK
      const notebook = await NotebookModel.deleteOne(
        {
          _id: notebookId,
          userId,
        },
        {
          session,
        },
      );

      // DELETE NOTES OF NOTEBOOK
      await noteRepository.deleteNotesByNotebookId(userId, notebookId, session);

      //   DELETE NOTE TAGS USING NOTEBOOK ID
      await noteTagRepository.deleteNoteTagsByNotebookId(
        userId,
        notebookId,
        session,
      );

      return notebook;
    });
  }

  async createNotebook(userId: string, title: string) {
    return NotebookModel.create({
      userId,
      title,
    });
  }

  async getNotebookByUserId(userId: string) {
    return NotebookModel.find({
      userId,
    });
  }

  async createPrimaryNotebook(userId: string, session: ClientSession) {
    const [notebook] = await NotebookModel.create(
      [
        {
          userId,
          title: "My Notebook",
          primary: true,
        },
      ],
      { session },
    );

    return notebook;
  }
}

export const notebookRepository = new NotebookRepository();
