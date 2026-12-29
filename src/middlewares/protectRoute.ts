import { cookiesObj } from "@/config/cookies.js";
import AppError from "@/config/app-error.js";
import { decrypt } from "@/config/encrypt.js";
import { TokenDecryptUserType } from "@/modules/auth/auth.types.js";
import type { Request, Response, NextFunction, RequestHandler } from "express";

const protectRoute = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { token } = cookiesObj(req);

    if (!token) {
      throw new AppError("UnAuthorized Access", 403);
    }

    const decoded = decrypt<TokenDecryptUserType>(token);

    // const findUser = await User.findById(decoded.id);

    // if (!findUser) {
    //   return next(
    //     new HandleGlobalError(
    //       "UnAuthorized Access. You are not our User",
    //       403,
    //       "Failed",
    //     ),
    //   );
    // }

    req.userId = decoded.id;

    next();
  } catch (error) {
    next(error);
  }
};

export default protectRoute;
