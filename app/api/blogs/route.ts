/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database";
import { mongo_uri } from "@/constant";
import { Blog } from "@/models/blog";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const limit = searchParams.get("limit") || "10";
  const page = searchParams.get("page") || "1";
  const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit);

  try {
    await connectDB(mongo_uri);
    const blogs = await Blog.find()
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number.parseInt(limit));

    const totalData = await Blog.countDocuments();

    return NextResponse.json({
      total: totalData,
      page: page,
      limit: limit,
      data: blogs,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB(mongo_uri);
    const blogData = await req.json();
    const { title, description, imageUrl } = blogData;

    const newBlog = new Blog({
      title: title,
      description: description,
      imageUrl: imageUrl,
    });

    const blog = await newBlog.save();

    return NextResponse.json(
      {
        success: true,
        message: "Blog successfully added",
        data: blog,
      },
      {
        status: 201,
      },
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      },
    );
  }
}
