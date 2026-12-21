import z from "zod"
import { PostSchema } from "./PostSchema";

export const CreatePostSchema = PostSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });

export type CreatePostInput = z.infer<typeof CreatePostSchema>;