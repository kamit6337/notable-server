import { z } from "zod";

export const newPasswordZodSchema = z.object({
  body: z.object({
    token: z.string().min(6),
    email: z.email(),
    password: z.string().min(8),
  }),
  params: z.object({}),
  query: z.object({}),
  headers: z.object({}),
});

export type NewPasswordZodSchemaType = z.output<typeof newPasswordZodSchema>;

export const forgotPasswordZodSchema = z.object({
  body: z.object({
    email: z.email(),
  }),
  params: z.object({}),
  query: z.object({}),
  headers: z.object({}),
});

export type ForgotPasswordZodSchemaType = z.output<
  typeof forgotPasswordZodSchema
>;

export const loginZodSchema = z.object({
  body: z.object({
    email: z.email(),
    password: z.string().min(8),
  }),
  params: z.object({}),
  query: z.object({}),
  headers: z.object({}),
});

export type LoginZodSchemaType = z.output<typeof loginZodSchema>;

export const signupZodSchema = z.object({
  body: z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8),
  }),
  params: z.object({}),
  query: z.object({}),
  headers: z.object({}),
});

export type SignUpZodSchemaType = z.output<typeof signupZodSchema>;
