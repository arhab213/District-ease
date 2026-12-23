import { Post } from "../../schema/PostSchema";
import { type PostResponseType } from "../../schema/PostResponseSchema";

export function mapPostToTable(post:Post ): PostResponseType {
    const {id, postNumber, electricalCells, district} = post

    return {
      id,
      manoeuvrier: "N/A",
      post: postNumber,
      amount: electricalCells.length,
      status:"pending" ,
      district: district.name,
    };
  }