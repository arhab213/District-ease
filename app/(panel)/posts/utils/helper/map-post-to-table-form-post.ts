import { Post } from "../../schema/PostSchema";
import { type PostResponseType } from "../../schema/PostResponseSchema";
import countCellsToGetConnectionType from "./get-connection-type";

export function mapPostToTable(post:Post ): PostResponseType {
    const {id, postNumber, electricalCells, district,address} = post

    return {
      id,
      post: postNumber,
      connectionType : countCellsToGetConnectionType(electricalCells.length),
      address,
      district: district.name,
    };
  }