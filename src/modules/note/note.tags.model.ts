import mongoose from "mongoose";

const noteTagSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "UserID must be provided"],
      select: false,
    },
    notebookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notebook",
      required: [true, "Please provide a Notebook Id"],
      select: false,
    },
    noteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Note",
      required: true,
    },
    tagId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tag",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

noteTagSchema.index(
  { userId: 1, notebookId: 1, noteId: 1, tagId: 1 },
  { unique: true },
);

export const NoteTagModel = mongoose.model("Note_Tag", noteTagSchema);
