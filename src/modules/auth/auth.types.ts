import type { UserModelType } from "./auth.model.js";

export type Token_Forgot_Password = {
  id: string;
  email: string;
  iat: number;
  exp: number;
};

export type TokenDecryptUserType = {
  id: string;
  role: "user" | "admin";
};

export type OAuthUserReq = {
  id: string;
  provider: string;
  _json: { name: string; email: string; picture: string };
};

export type CreateOAuthUserType = Pick<
  UserModelType,
  "name" | "email" | "photo" | "OAuthId" | "OAuthProvider"
>;

export type CreateNewUserType = Pick<
  UserModelType,
  "name" | "email" | "photo"
> & { password: string };
