import mongoose, { InferSchemaType } from "mongoose";
import bcrypt from "bcryptjs";
import { env } from "@/config/env.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      default: null,
      select: false,
      required: false,
    },
    photo: {
      type: String,
      required: [true, "Please provide pic"],
    },
    OAuthId: {
      type: String,
      default: null,
      select: false,
      required: false,
    },
    OAuthProvider: {
      type: String,
      default: null,
      select: false,
      required: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    passwordResetTokenHash: {
      type: String,
      select: false,
    },
    passwordResetExpiresAt: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

// userSchema.methods.checkPassword = function (given_password: string) {
//   //   WORK: CHECK IF USER PASSWORD DOES NOT MATCH WITH HASH PASSWORD
//   const checkPassword = bcrypt.compareSync(given_password, this.password); // Boolean

//   return checkPassword;
// };

// userSchema.pre("save", function (next : Function) {
//   // Check if there's a password to hash
//   if (this.password) {
//     this.password = bcrypt.hashSync(this.password, env.SALT_ROUND);
//   }

//   next();
// });

// userSchema.pre("save", async function (next) {
//   await Notebook.create({
//     user: this._id,
//     title: "My Notebook",
//     primary: true,
//   });

//   next();
// });

export const UserModel = mongoose.model("User", userSchema);

export type UserModelType = InferSchemaType<typeof userSchema>;
