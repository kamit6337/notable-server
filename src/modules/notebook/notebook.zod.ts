import z from "zod";

export const notebookZodSchema = z.object({
  _id: z.string().min(3),
  userId: z.string().min(3),
  title: z.string().min(3),
  primary: z.boolean(),
  shortcut: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type NotebookZodSchemaType = z.infer<typeof notebookZodSchema>;
