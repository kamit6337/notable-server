import { ClientSession } from "mongoose";
import { NoteModel } from "./note.model.js";
import { withTransaction } from "@/utils/withTransaction.js";
import { noteTagRepository } from "./note.tags.db.js";
import { UpdateNoteType } from "./note.types.js";

class NoteRepository {
  async updateNoteShortcut(userId: string, noteId: string, shortcut: boolean) {
    return NoteModel.findOneAndUpdate(
      {
        _id: noteId,
        userId,
      },
      {
        shortcut,
      },
      {
        new: true,
      },
    );
  }

  async updateNote(userId: string, noteObj: UpdateNoteType) {
    return NoteModel.findOneAndUpdate(
      {
        _id: noteObj.id,
        userId,
      },
      {
        title: noteObj.title,
        body: noteObj.body,
        shortcut: noteObj.shortcut,
      },
      { new: true },
    );
  }

  async deleteNote(userId: string, noteId: string) {
    return withTransaction(async (session) => {
      await NoteModel.deleteOne(
        {
          _id: noteId,
          userId,
        },
        { session },
      );

      await noteTagRepository.deleteNoteTagsByNoteId(userId, noteId, session);

      return "Note and its Tags deleted successfully";
    });
  }

  async createNote(userId: string, notebookId: string) {
    const findListOfUnitiledNoNotes = await NoteModel.find({
      user: userId,
      title: new RegExp("Untitled", "i"),
    }).lean();

    // USED NUMBERS
    let usedNumbers = new Set();

    if (findListOfUnitiledNoNotes?.length > 0) {
      findListOfUnitiledNoNotes.forEach((note) => {
        if (note.title === "Untitled") {
          usedNumbers.add(0);
        } else {
          const count = note.title.split("-")[1];
          usedNumbers.add(parseInt(count));
        }
      });
    }

    // Find the smallest available number
    let availableNumber = 0;
    while (usedNumbers.has(availableNumber)) {
      availableNumber++;
    }

    const title =
      availableNumber === 0 ? "Untitled" : `Untitled-${availableNumber}`;

    return NoteModel.create({
      userId,
      notebookId,
      title,
    });
  }

  async getNotes(userId: string) {
    return NoteModel.find({
      userId,
    });
  }

  async deleteNotesByNotebookId(
    userId: string,
    notebookId: string,
    session: ClientSession,
  ) {
    return NoteModel.deleteMany(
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

export const noteRepository = new NoteRepository();
