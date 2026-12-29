import mongoose, { type ClientSession } from "mongoose";

type TransactionCallback<T> = (session: ClientSession) => Promise<T>;

export const withTransaction = async <T>(
  callback: TransactionCallback<T>,
): Promise<T> => {
  const session = await mongoose.startSession();

  try {
    let result!: T;

    await session.withTransaction(async () => {
      result = await callback(session);
    });

    return result;
  } finally {
    await session.endSession();
  }
};
