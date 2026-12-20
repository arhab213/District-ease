import { z } from "zod"
import { PostSchema } from "./post";

export const UpdatePostSchema = PostSchema
  .omit({ id: true })
  .partial();

export type UpdatePostInput = z.infer<typeof UpdatePostSchema>;