import z from "zod";
import { notebookZodSchema } from "./notebook.zod.js";

export const deleteNotebookZodSchema = z.object({
  query: z.object({
    id: z.string().min(3),
  }),
});

export type DeleteNotebookZodSchemaType = z.infer<
  typeof deleteNotebookZodSchema
>;

export const updateNotebookZodSchema = z.object({
  body: z.object({
    id: z.string().min(3),
    title: z.string().min(3),
    primary: z.boolean(),
    shortcut: z.boolean(),
  }),
});

export type UpdateNotebookZodSchemaType = z.infer<
  typeof updateNotebookZodSchema
>;

export const createNotebookZodSchema = z.object({
  body: notebookZodSchema.pick({
    title: true,
  }),
  params: z.object({}),
});

export type CreateNotebookZodSchemaType = z.infer<
  typeof createNotebookZodSchema
>;
