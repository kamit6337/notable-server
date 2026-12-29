import type { Request, Response, NextFunction, RequestHandler } from "express";
import { noteRepository } from "./note.db.js";
import { UpdateNoteType } from "./note.types.js";
import { noteTagRepository } from "./note.tags.db.js";

class NoteService {
  async getNoteTags(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const noteTags = await noteTagRepository.getNoteTagsByUserId(userId);

    res.json(noteTags);
  }

  async updateNoteShortcut(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { id, shortcut },
    } = req;

    const note = await noteRepository.updateNoteShortcut(
      userId,
      id as string,
      shortcut as boolean,
    );

    res.json(note);
  }
  async updateNote(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const noteObj = req.body;

    const note = await noteRepository.updateNote(
      userId,
      noteObj as UpdateNoteType,
    );

    res.json(note);
  }

  async deleteNote(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      query: { id: noteId },
    } = req;

    await noteRepository.deleteNote(userId, noteId as string);

    res.json({
      message: "Delete Note Successfully",
    });
  }

  async createNote(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const {
      body: { id: notebookId },
    } = req;

    const note = await noteRepository.createNote(userId, notebookId);

    res.json(note);
  }

  async getNotes(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.userId!;

    const notes = await noteRepository.getNotes(userId);

    res.json(notes);
  }
}

export const noteService = new NoteService();
