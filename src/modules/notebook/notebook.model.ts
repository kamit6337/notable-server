import mongoose, { InferSchemaType } from "mongoose";

const notebookSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "UserID must be provided"],
      select: false,
    },
    title: {
      type: String,
      required: [true, "Please provide a Title to your Notebook"],
    },
    primary: {
      type: Boolean,
      default: false,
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

notebookSchema.index({ userId: 1, title: 1 }, { unique: true });
notebookSchema.index(
  { userId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      primary: true,
    },
  },
);

export const NotebookModel = mongoose.model("Notebook", notebookSchema);

export type NotebookModelType = InferSchemaType<typeof notebookSchema>;
