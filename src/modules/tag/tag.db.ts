import { withTransaction } from "@/utils/withTransaction.js";
import { TagModel } from "./tag.model.js";
import { noteTagRepository } from "../note/note.tags.db.js";

class TagRepository {
  async deleteTag(userId: string, tagId: string) {
    return withTransaction(async (session) => {
      await TagModel.deleteOne({ userId, _id: tagId });

      await noteTagRepository.deleteNoteTagsByTagId(userId, tagId, session);

      return "Tag Deleted Successfully";
    });
  }

  async updateTag(userId: string, id: string, title: string) {
    return TagModel.findOneAndUpdate(
      {
        _id: id,
        userId,
      },
      {
        title,
      },
      {
        new: true,
      },
    );
  }

  async createTag(userId: string, title: string) {
    return TagModel.create({
      userId,
      title,
    });
  }

  async getTagsByUserId(userId: string) {
    return TagModel.find({ userId });
  }
}

export const tagRepository = new TagRepository();
