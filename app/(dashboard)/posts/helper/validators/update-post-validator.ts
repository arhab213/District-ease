import { UpdatePostSchema } from "../../schema/updatePostSchema";
import { validate } from "@/lib/core/validate";

export function validateUpdatePostData(data:unknown){
    return validate<typeof UpdatePostSchema>(UpdatePostSchema,data)
}