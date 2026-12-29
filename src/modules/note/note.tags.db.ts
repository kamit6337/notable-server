import { ClientSession } from "mongoose";
import { NoteTagModel } from "./note.tags.model.js";

class NoteTagRepository {
  async getNoteTagsByUserId(userId: string) {
    return NoteTagModel.find({
      userId,
    });
  }

  async deleteNoteTagsByTagId(
    userId: string,
    tagId: string,
    session: ClientSession,
  ) {
    return NoteTagModel.deleteMany(
      {
        userId,
        tagId,
      },
      {
        session,
      },
    );
  }

  async deleteNoteTagsByNoteId(
    userId: string,
    noteId: string,
    session: ClientSession,
  ) {
    return NoteTagModel.deleteMany(
      {
        userId,
        noteId,
      },
      {
        session,
      },
    );
  }
  async deleteNoteTagsByNotebookId(
    userId: string,
    notebookId: string,
    session: ClientSession,
  ) {
    return NoteTagModel.deleteMany(
      {
        userId,
        notebookId,
      },
      {
        session,
      },
    );
  }
}

export const noteTagRepository = new NoteTagRepository();
