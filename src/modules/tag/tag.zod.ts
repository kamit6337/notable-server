import z from "zod";

export const tagZodSchema = z.object({
  _id: z.string().min(3),
  userId: z.string().min(3),
  title: z.string().min(3),

  createdAt: z.date(),
  updatedAt: z.date(),
});

export type TagZodSchemaType = z.infer<typeof tagZodSchema>;
