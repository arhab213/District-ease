import { PostSchema } from "../../schema/PostSchema";
import { validate } from "@/lib/core/utils/validate";
import z from "zod"
export async function getPosts() {
  const response = await fetch("/posts/api");

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const result = await response.json();
console.log(result)
  return result;
}