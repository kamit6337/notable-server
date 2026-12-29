import express from "express";
import { tagService } from "./tag.service.js";

const router = express.Router();

router
  .route("/tags")
  .get(tagService.getTags)
  .post(tagService.createTag)
  .patch(tagService.updateTag)
  .delete(tagService.deleteTag);

export default router;
