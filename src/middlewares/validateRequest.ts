import type { RequestHandler } from "express";
import { z } from "zod";

export const validateRequest = <T extends z.ZodType>(
  schema: T,
  errMsg = "Invalid request data",
): RequestHandler<any, any, any, any, { validated: z.output<T> }> => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
      headers: req.headers,
    });

    if (!result.success) {
      return res.status(400).json({
        status: "fail",
        message: errMsg,
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    res.locals.validated = result.data;

    next();
  };
};
