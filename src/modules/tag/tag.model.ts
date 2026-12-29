import mongoose, { InferSchemaType } from "mongoose";

const tagSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "UserID must be provided"],
      select: false,
    },
    title: {
      type: String,
      required: [true, "Please provide a Tag Title"],
    },
  },
  {
    timestamps: true,
  },
);

tagSchema.index({ userId: 1, title: 1 }, { unique: true });

export const TagModel = mongoose.model("Tag", tagSchema);

export type TagModelType = InferSchemaType<typeof tagSchema>;
