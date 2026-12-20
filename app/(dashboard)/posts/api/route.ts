import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import Post from "@/lib/models/Post"
import { PostSchema } from "../schema/post";
import { validatePostCreateInputData } from "../helper/validators/create-post-validator";

export async function GET() {
  try {
    await connectDB();

    const posts = await Post.find().lean();

    return NextResponse.json(posts);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

export async function POST(request:Request){
  try {
   
    const data = await request.json()
    const validatedData = validatePostCreateInputData(data)

    await connectDB()

    const post = await Post.create(validatedData)

    return NextResponse.json(post, { status: 201 });

  } catch (error) {
    console.error("Post creation failed:", error);

    return NextResponse.json(
      { message: "Failed to create post" },
      { status: 500 }
    );
  }
}