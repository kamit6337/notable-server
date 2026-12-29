import AppError from "@/config/app-error.js";
import type { Request, Response, NextFunction, RequestHandler } from "express";
import {
  OAuthUserReq,
  Token_Forgot_Password,
  TokenDecryptUserType,
} from "./auth.types.js";
import { authRepository } from "./auth.db.js";
import { decrypt, encrypt } from "@/config/encrypt.js";
import { env } from "@/config/env.js";
import { cookieOptions } from "@/config/cookieOptions.js";
import { cookiesObj } from "@/config/cookies.js";
import sendValidatedResponse from "@/utils/sendValidatedResponse.js";
import { loginCheckResponseSchema } from "./auth.response.js";
import {
  ForgotPasswordZodSchemaType,
  LoginZodSchemaType,
  NewPasswordZodSchemaType,
  SignUpZodSchemaType,
} from "./auth.request.js";
import { comparePassword } from "@/config/bcrypt.js";
import profileImage from "@/config/profileImage.js";
import { hashToken } from "@/config/token.js";
import { htmlTemplate } from "@/config/html_template.js";
import { sendEmail } from "@/config/email.js";

class AuthService {
  async newPassword(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const {
      body: { token, email, password },
    } = req as unknown as NewPasswordZodSchemaType;

    const decryptObj = decrypt<Token_Forgot_Password>(token);

    const now = Date.now();

    if (now > decryptObj.exp) {
      throw new AppError("Expired. Please try again", 403);
    }

    if (email !== decryptObj.email) {
      throw new AppError("Invalid Data. Please try again", 403);
    }

    const tokenHash = hashToken(token);

    const user = await authRepository.savePasswordAndDeleteToken(
      decryptObj.id,
      decryptObj.email,
      password,
      tokenHash,
    );

    if (!user) {
      throw new AppError(
        "Invalid or expired reset link. Please request a new one.",
        403,
      );
    }

    res.json({
      message: "Successfully updated password",
    });
  }

  async forgotPassword(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const {
      body: { email },
    } = req as unknown as ForgotPasswordZodSchemaType;

    const user = await authRepository.getUserByEmail(email);

    if (!user) {
      throw new AppError("Invalid email or password");
    }

    const now = Date.now();

    // MARK: GENERATE TOKEN BASED ON USER ID AND ITS EMAIL
    const token = encrypt({
      id: user._id.toString(),
      email: user.email,
      iat: now,
      exp: now + 15 * 60 * 1000, // 15 minutes
    });

    // CREATE HASH TOKEN FROM GENERATED TOKEN AND SAVED INTO DB
    const tokenHash = hashToken(token);

    await authRepository.updatePasswordResetToken(
      user._id.toString(),
      tokenHash,
      new Date(now + 15 * 60 * 1000),
    );

    // CREATE A LINK TO RESET PASSWORD
    const otpUrl = new URL(`${env.CLIENT_URL}/createNewPassword`);

    otpUrl.searchParams.set("token", token);
    otpUrl.searchParams.set("email", user.email);

    const template = await htmlTemplate.otp(otpUrl.toString());

    await sendEmail(user.email, template);

    res.json({
      message: "Successfully send link to Email",
    });
  }

  async signup(req: Request, res: Response, next: NextFunction): Promise<void> {
    const {
      body: { email, password, name },
    } = req as unknown as SignUpZodSchemaType;

    const createUser = await authRepository.createUser({
      name,
      email,
      password,
      photo: profileImage(name),
    });

    if (!createUser) {
      throw new AppError("Issue in Signup. Please try later");
    }

    // MARK: IF USER IS CREATED
    const token = encrypt({
      id: createUser._id.toString(),
      role: createUser.role,
    });

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      message: "SignUp Successfully",
    });
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    const {
      body: { email, password },
    } = req as unknown as LoginZodSchemaType;

    const findUser = await authRepository.getUserByEmail(email);

    // CHECK USER PRESENT WITH THAT EMAIL
    if (!findUser || !findUser.password) {
      throw new AppError("Email or Password is Incorrect", 404);
    }

    // IS PASSWORD MATCHED
    const isPasswordValid = await comparePassword(password, findUser.password);

    if (!isPasswordValid) {
      throw new AppError("Email or Password is Incorrect", 404);
    }

    // MARK: IF USER IS CORRECT
    const token = encrypt({
      id: findUser._id.toString(),
      role: findUser.role,
    });

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      message: "Login Successfully",
    });
  }

  async loginCheck(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { token } = cookiesObj(req);

    if (!token) {
      throw new AppError("UnAuthenticated. Please login ", 403);
    }

    const tokenObj = decrypt<TokenDecryptUserType>(token);

    const user = await authRepository.getUserById(tokenObj.id);

    if (!user) {
      throw new AppError("UnAuthorised Access. Please try later", 403);
    }

    sendValidatedResponse(
      res,
      loginCheckResponseSchema,
      {
        id: user._id,
        name: user.name,
        photo: user.photo,
        email: user.email,
        role: user.role,
      },
      201,
    );
  }

  async OAuthLoginSuccess(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    if (!req.user)
      return next(new AppError("Error in login. Please try again!", 403));

    const {
      id,
      provider,
      _json: { name, email, picture },
    } = req.user as OAuthUserReq;

    const findUser = await authRepository.getOAuthUser(email, id);

    // MARK: IF NOT FIND USER

    if (!findUser) {
      // MARK: CREATE USER
      const createUser = await authRepository.createOAuthUser({
        name,
        email,
        photo: picture,
        OAuthId: id,
        OAuthProvider: provider,
      });

      if (!createUser) {
        return next(new AppError("Issue in Signup", 404));
      }

      const token = encrypt({
        id: createUser._id,
        role: createUser.role,
      });

      res.cookie("token", token, cookieOptions);

      res.redirect(env.CLIENT_URL);
      return;
    }

    // MARK: IF FIND USER IS PRESENT
    const token = encrypt({
      id: findUser._id.toString(),
      role: findUser.role,
    });

    res.cookie("token", token, cookieOptions);

    res.redirect(env.CLIENT_URL);

    return;
  }

  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    const cookies = cookiesObj(req);

    Object.keys(cookies).forEach((cookie) => {
      res.clearCookie(cookie);
    });

    res.status(200).json({
      message: "Successfully Logout",
    });
  }
}

export const authService = new AuthService();
