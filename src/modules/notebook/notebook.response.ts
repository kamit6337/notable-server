import z from "zod";
import { notebookZodSchema } from "./notebook.zod.js";

const notebookResponseSchema = notebookZodSchema.pick({
  _id: true,
  title: true,
  primary: true,
  shortcut: true,
  createdAt: true,
  updatedAt: true,
});

export const updateNotebookResponseSchema = notebookResponseSchema;

export const createNotebookResponseSchema = notebookResponseSchema;

export const getNotebooksResponseSchema = z.array(notebookResponseSchema);
