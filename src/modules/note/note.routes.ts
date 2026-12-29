import express from "express";
import { noteService } from "./note.service.js";

const router = express.Router();

router
  .route("/")
  .get(noteService.getNotes)
  .post(noteService.createNote)
  .patch(noteService.updateNote)
  .delete(noteService.deleteNote);

router.get("/note-tags", noteService.getNoteTags);
router.patch("/shortcut", noteService.updateNoteShortcut);

export default router;
