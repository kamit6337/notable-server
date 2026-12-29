import type { Response } from "express";
import { z } from "zod";

const sendValidatedResponse = <T extends z.ZodType>(
  res: Response,
  schema: T,
  data: unknown,
  statusCode = 200,
): void => {
  const modifyData =
    typeof data === "object" ? JSON.parse(JSON.stringify(data)) : data;

  const validatedData = schema.parse(modifyData);

  res.status(statusCode).json(validatedData);
};

export default sendValidatedResponse;
