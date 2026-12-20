import { PostSchema } from "../../schema/post";

export async function getPosts() {
  const response = await fetch("/posts/api");

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const result = await response.json();

  return PostSchema.parse(result);
}