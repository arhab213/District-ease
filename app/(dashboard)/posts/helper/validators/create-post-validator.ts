import { validate } from "@/lib/core/validate";
import { CreatePostSchema} from "../../schema/createPosteSchema";

export function validatePostCreateInputData(data:unknown){
   return validate<typeof CreatePostSchema>(CreatePostSchema,data)
}