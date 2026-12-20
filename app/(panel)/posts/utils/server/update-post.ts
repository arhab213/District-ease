import { PostSchema } from "../../schema/PostSchema";
import { UpdatePostSchema } from "../../schema/UpdatePostSchema";
import type { UpdatePostInput } from "../../schema/UpdatePostSchema";
  
export async function updatePost(
    id: string,
    data: UpdatePostInput
  ) {
    const validatedData = UpdatePostSchema.parse(data);
  
    const response = await fetch(`/api/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedData),
    });
  
    if (!response.ok) {
      throw new Error("Failed to update post");
    }
  
    const result = await response.json();
  
    return PostSchema.parse(result);
  }