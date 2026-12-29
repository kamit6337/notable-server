import { z } from "zod";
import { userZodSchema } from "./auth.zod.js";

export const loginCheckResponseSchema = userZodSchema.pick({
  id: true,
  name: true,
  email: true,
  photo: true,
  role: true,
});

export type LoginCheckResponseType = z.output<typeof loginCheckResponseSchema>;
