import { Post } from "../../schema/PostSchema";
import { type PostResponseType } from "../../schema/PostResponseSchema";

export function mapPostToTable(post:Post ): PostResponseType {
    const {id, postNumber, electricalCells, district} = post
    console.log(post.postNumber)
    return {
      id,
      manoeuvrier: "N/A",
      post: postNumber,
      amount: electricalCells.length,
      status: "pending",
      district: district.name,
    };
  }