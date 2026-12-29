import mongoose, { InferSchemaType } from "mongoose";

const noteSchema = new mongoose.Schema(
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
    },
    title: {
      type: String,
      default: "Untitled",
    },
    body: {
      type: mongoose.Schema.Types.Mixed,
      default: "",
    },
    shortcut: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const NoteModel = mongoose.model("Note", noteSchema);

export type NoteModelType = InferSchemaType<typeof noteSchema>;
