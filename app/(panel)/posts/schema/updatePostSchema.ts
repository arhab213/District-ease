import { z } from "zod"
import { PostSchema } from "./PostSchema";

export const UpdatePostSchema = PostSchema
  .omit({ id: true })
  .partial();

export type UpdatePostInput = z.infer<typeof UpdatePostSchema>;