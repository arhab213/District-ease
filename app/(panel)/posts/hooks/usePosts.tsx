"use client"

import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../utils/server/get-posts";
import { postKeys } from "../config/query/query-keys";

export function usePosts() {
  return useQuery({
    queryKey: postKeys.lists(),
    queryFn: getPosts,
  });
}