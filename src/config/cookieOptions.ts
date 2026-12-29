import { CookieOptions } from "express";
import { env } from "./env.js";
import ms from "ms";

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  maxAge: ms(env.AUTH_EXPIRES_IN),
  sameSite: env.NODE_ENV === "production" ? "none" : "lax",
  secure: env.NODE_ENV === "production",
  signed: true,
  path: "/",
};
