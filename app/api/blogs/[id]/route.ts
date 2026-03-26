/* eslint-disable @typescript-eslint/no-explicit-any */
import { mongo_uri } from "@/constant";
import { connectDB } from "@/database";
import { Blog } from "@/models/blog";
import { NextResponse, NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB(mongo_uri);
    const blog = await Blog.findById((await params).id);
    return NextResponse.json({
      success: true,
      data: blog,
    });
  } catch (error: any) {
    if (error.name === "CastError" && error.kind === "ObjectId") {
      return NextResponse.json(
        {
          success: false,
          message: "Resource Error",
        },
        {
          status: 404,
        },
      );
    }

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

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB(mongo_uri);
    await Blog.deleteOne({ _id: (await params).id });
    return NextResponse.json({
      success: true,
      message: "Blog successfully removed.",
    });
  } catch (error: any) {
    if (error.name === "CastError" && error.kind === "ObjectId") {
      return NextResponse.json(
        {
          success: false,
          message: "Resource Error",
        },
        {
          status: 404,
        },
      );
    }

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

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB(mongo_uri);
    const { title, description, imageUrl } = await req.json();
    const blog = await Blog.findOne({ _id: (await params).id });

    blog.title = title;
    blog.description = description;
    blog.imageUrl = imageUrl;

    const updatedBlog = await blog.save();

    return NextResponse.json({
      success: true,
      data: updatedBlog,
    });
  } catch (error: any) {
    if (error.name === "CastError" && error.kind === "ObjectId") {
      return NextResponse.json(
        {
          success: false,
          message: "Resource Error",
        },
        {
          status: 404,
        },
      );
    }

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
