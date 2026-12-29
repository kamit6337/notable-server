import type { ErrorRequestHandler } from "express";

import { env } from "@/config/env.js";
import AppError from "@/config/app-error.js";

const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
  // Delegate if response headers have already been sent.
  if (res.headersSent) {
    return next(err);
  }

  let error: AppError;

  // Known application error
  if (err instanceof AppError) {
    error = err;
  } else {
    // Convert unexpected errors into a generic internal server error.
    error = new AppError(
      "Something went wrong on the server.",
      500,
      "Internal Server Error",
    );
  }

  if (err.name === "MulterError" && err.code === "LIMIT_UNEXPECTED_FILE") {
    error = new AppError(
      "Please check your file once again. There is some issue in it.",
      404,
      "Multer Error",
    );
  }

  if (err.name === "TypeError") {
    error = new AppError(
      "Server is down. Please login again after sometime!",
      404,
      "Server Error",
    );
  }

  if (err.name === "TokenError") {
    error = new AppError(
      "Sorry, your session has expired",
      400,
      "UnAuthorized",
    );
  }

  if (err.name === "TokenExpiredError") {
    error = new AppError(
      "Sorry, your session has expired",
      401,
      "UnAuthorized",
    );
  }

  if (err.name === "ValidationError") {
    error = new AppError(`Validation Error : ${err.message}`, 401, "Error");
  }

  if (err.code === 11000) {
    let message = "";

    Object.keys(err.keyValue).forEach((key) => {
      message += key + ", ";
    });

    message = message.split(",").slice(0, -1).join(",");
    message = message + " - this should be Unique. Try Different....";

    error = new AppError(message, 400, "Duplicate Error");
  }

  if (err.name === "JsonWebTokenError") {
    error = new AppError("Please login...", 404, "Forbidden");
  }

  if (err.message.includes("ETIMEDOUT")) {
    error = new AppError(
      "Please check your connection. This is a network issues.",
      404,
      "Connection Error",
    );
  }

  if (err.name === "AxiosError") {
    error = new AppError(
      "Please check your URL or you API key or Bearer Token.",
      404,
      "Axios Error",
    );
  }

  if (err.name === "InternalOAuthError") {
    res.redirect(env.CLIENT_URL);
    return;
  }

  // Log the original error for debugging.
  if (error.statusCode >= 500) {
    console.error({
      method: req.method,
      url: req.originalUrl,
      error: err,
    });
  }

  if (env.NODE_ENV === "production") {
    res.status(error.statusCode).json({
      status: error.status,
      message: error.message,
    });
  }

  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
    stack: error.stack,
  });
};

export default globalErrorHandler;
