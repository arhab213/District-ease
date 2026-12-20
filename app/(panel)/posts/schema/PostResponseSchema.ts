import { PostSchema } from "./PostSchema";
import z from "zod"

export const PostResponseSchema = PostSchema.transform((post) => ({
    id: post.id,
    manoeuvrier: "N/A",
    post: post.postNumber,
    amount: post.electricalCells.length,
    status: "pending" as const,
    district: post.district.name,
  }));

export type PostResponseType = z.infer<typeof PostResponseSchema>;

//manoeuvrier and status will be dynamic after Auth implementation
//the address should be collected each post should have it's own location
