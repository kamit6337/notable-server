import * as Sentry from "@sentry/node";
import express from "express";
import "./config/passport.js";
import globalMiddlewares from "./middlewares/global-middlewares.js";
import globalErrorHandler from "./middlewares/global-error-handler.js";
import authRouter from "./modules/auth/auth.routes.js";
import notebookRouter from "@/modules/notebook/notebook.routes.js";
import noteRouter from "@/modules/note/note.routes.js";
import tagRouter from "@/modules/tag/tag.routes.js";
import AppError from "./config/app-error.js";
import protectRoute from "./middlewares/protectRoute.js";
import { getHealthStatus } from "./config/health.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from the server");
});

app.get("/health", async (req, res) => {
  const status = await getHealthStatus();

  res.json(status);
});

// NOTE: GLOBAL MIDDLEWARES
globalMiddlewares(app);

// NOTE: DIFFERENT ROUTES
app.use("/auth", authRouter);
app.use("/notebooks", protectRoute, notebookRouter);
app.use("/notes", protectRoute, noteRouter);
app.use("/tags", protectRoute, tagRouter);

// The error handler must be registered before any other error middleware and after all controllers
Sentry.setupExpressErrorHandler(app);

// NOTE: UNIDENTIFIED ROUTES
app.all("/{*splat}", (req, res, next) => {
  return next(
    new AppError(
      `Route not found: ${req.method} ${req.originalUrl}`,
      404,
      "Not Found",
    ),
  );
});

//  NOTE: GLOBAL ERROR HANDLER
app.use(globalErrorHandler);

export default app;
