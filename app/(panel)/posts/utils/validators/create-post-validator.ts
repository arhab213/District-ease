import { validate } from "@/lib/core/utils/validate";
import { CreatePostSchema } from "../../schema/CreatePosteSchema";

export function validatePostCreateInputData(data:unknown){
   return validate<typeof CreatePostSchema>(CreatePostSchema,data)
}