import express from "express";
import { notebookService } from "./notebook.service.js";
import { validateRequest } from "@/middlewares/validateRequest.js";
import {
  createNotebookZodSchema,
  deleteNotebookZodSchema,
  updateNotebookZodSchema,
} from "./notebook.request.js";

const router = express.Router();

// NOTE: All REQUEST RELATED TO NOTEBOOK
router
  .route("/")
  .get(notebookService.getNotebooks)
  .post(
    validateRequest(createNotebookZodSchema),
    notebookService.createNotebook,
  )
  .patch(
    validateRequest(updateNotebookZodSchema),
    notebookService.updateNotebook,
  )
  .delete(
    validateRequest(deleteNotebookZodSchema),
    notebookService.deleteNotebook,
  );

router.patch("/primary", notebookService.changeDefaultNotebook);

export default router;
