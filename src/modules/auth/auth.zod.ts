import z from "zod";

export const userZodSchema = z.object({
  id: z.string().min(3),
  name: z.string().min(3),
  email: z.email(),
  password: z.string().min(8, "Password length must be atleast 8 character"),
  photo: z.url(),
  OAuthId: z.string().min(3),
  OAuthProvider: z.string().min(3),
  role: z.enum(["user", "admin"]),
});

export type UserZodSchemaType = z.infer<typeof userZodSchema>;
