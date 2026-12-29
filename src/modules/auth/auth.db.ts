import mongoose from "mongoose";
import { UserModel } from "./auth.model.js";
import { CreateNewUserType, CreateOAuthUserType } from "./auth.types.js";
import { hashPassword } from "@/config/bcrypt.js";
import { withTransaction } from "@/utils/withTransaction.js";
import { notebookRepository } from "../notebook/notebook.db.js";

class AuthRepository {
  async updatePasswordResetToken(
    userId: string,
    tokenHash: string,
    expiresAt: Date,
  ) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        $set: {
          passwordResetTokenHash: tokenHash,
          passwordResetExpiresAt: expiresAt,
        },
      },
      { new: true },
    );
  }

  async savePasswordAndDeleteToken(
    userId: string,
    email: string,
    password: string,
    tokenHashed: string,
  ) {
    const hashedPassword = await hashPassword(password);

    const user = await UserModel.findOneAndUpdate(
      {
        _id: userId,
        email: email,
        passwordResetTokenHash: tokenHashed,
        passwordResetExpiresAt: { $gt: new Date() },
      },
      {
        $set: {
          password: hashedPassword,
        },
        $unset: {
          passwordResetTokenHash: 1,
          passwordResetExpiresAt: 1,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    return user;
  }

  async getOAuthUser(email: string, oauthId: string) {
    return UserModel.findOne({
      email,
      OAuthId: oauthId,
    });
  }

  async createOAuthUser(userObj: CreateOAuthUserType) {
    return withTransaction(async (session) => {
      // CREATE NEW USER
      const [user] = await UserModel.create(
        [
          {
            name: userObj.name,
            email: userObj.email,
            photo: userObj.photo,
            OAuthId: userObj.OAuthId,
            OAuthProvider: userObj.OAuthProvider,
          },
        ],
        { session },
      );

      await notebookRepository.createPrimaryNotebook(
        user._id.toString(),
        session,
      );

      return user;
    });
  }

  async getUserById(id: string) {
    return UserModel.findById(id);
  }

  async getUserByEmail(email: string) {
    return UserModel.findOne({ email }).select("+password");
  }

  async createUser(obj: CreateNewUserType) {
    const hashedPassword = await hashPassword(obj.password);

    return withTransaction(async (session) => {
      const [user] = await UserModel.create(
        [
          {
            name: obj.name,
            email: obj.email,
            password: hashedPassword,
            photo: obj.photo,
          },
        ],
        { session },
      );

      await notebookRepository.createPrimaryNotebook(
        user._id.toString(),
        session,
      );
      return user;
    });
  }
}

export const authRepository = new AuthRepository();
