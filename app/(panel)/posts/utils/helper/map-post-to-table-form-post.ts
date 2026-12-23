import { Post } from "../../schema/PostSchema";
import { type PostResponseType } from "../../schema/PostResponseSchema";
import countCellsToGetConnectionType from "./get-connection-type";

export function mapPostToTable(post:Post ): PostResponseType {
    const {id, postNumber, electricalCells, district} = post

    return {
      id,
      post: postNumber,
      connectionType : countCellsToGetConnectionType(electricalCells.length),
      district: district.name,
    };
  }