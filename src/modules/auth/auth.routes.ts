import { env } from "@/config/env.js";
import express from "express";
import passport from "passport";
import { authService } from "./auth.service.js";
import {
  forgotPasswordZodSchema,
  loginZodSchema,
  newPasswordZodSchema,
  signupZodSchema,
} from "./auth.request.js";
import { validateRequest } from "@/middlewares/validateRequest.js";

const router = express.Router();

// NOTE: FORGOT PASSWORD
router.post(
  "/forgot",
  validateRequest(forgotPasswordZodSchema, "Email needs to provide"),
  authService.forgotPassword,
);

router.post(
  "/newPassword",
  validateRequest(newPasswordZodSchema),
  authService.newPassword,
);

// NOTE: CONTINUOUS CHECK LOGIN
router.get("/login/check", authService.loginCheck);

// NOTE: CUSTOM SIGNUP AND LOGIN
router.post(
  "/signup",
  validateRequest(signupZodSchema, "All Fields is needed"),
  authService.signup,
);
router.post(
  "/login",
  validateRequest(loginZodSchema, "Email or Password is not provided"),
  authService.login,
);

// NOTE: OAUTH SIGNUP AND LOGIN
router.get("/login/OAuth", authService.OAuthLoginSuccess);

// NOTE: LOGOUT AND UPDATE USER
router.get("/logout", authService.logout);

// NOTE: GOOGLE OAUTH
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    successRedirect: "/auth/login/OAuth",
    failureRedirect: env.CLIENT_URL,
  }),
);

export default router;
