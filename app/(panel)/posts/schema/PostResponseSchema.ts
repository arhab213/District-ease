import getConnectionType from "../utils/helper/get-connection-type";
import { PostSchema } from "./PostSchema";
import z from "zod"

export const PostResponseSchema = PostSchema.transform((post) => ({
    id: post.id,
    post: post.postNumber,
    connectionType: getConnectionType(post.electricalCells.length),
    address:post.address,
    district: post.district.name,
  }));

export type PostResponseType = z.infer<typeof PostResponseSchema>;


