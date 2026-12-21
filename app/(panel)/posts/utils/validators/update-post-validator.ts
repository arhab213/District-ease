import { UpdatePostSchema } from "../../schema/UpdatePostSchema";
import { validate } from "@/lib/core/utils/validate";

export function validateUpdatePostData(data:unknown){
    return validate<typeof UpdatePostSchema>(UpdatePostSchema,data)
}