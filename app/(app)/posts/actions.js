"use server";

import CookieVal from "@/app/_lib/cookieValue";
import prisma from "@/app/_lib/prisma";
import { redirect } from "next/navigation";

export async function createPost(state, formData) {
  const title = formData.get("title");
  const content = formData.get("content");
  const userID = await CookieVal();

  const user = await prisma.user.findUnique({
    where: { id: userID.userID },
  });

  if (!user) {
    return {
      error: "User not found",
    };
  }
  if (!title || !content) {
    return {
      error: "Title and content are required",
    };
  }

  const postSlugExist = await prisma.post.findUnique({
    where: { slug: title.toLowerCase().replace(/\s+/g, "-") },
  });

  if (postSlugExist) {
    return {
      error: "Post with same slug exist please chang the post title",
      title: formData.get("title"),
      content: formData.get("content"),
      success: false,
    };
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      author: {
        connect: {
          email: user.email,
        },
      },
    },
  });

  return {
    success: true,
    message: "Post created successfully",
    newPost: post,
  };
}

export async function editPost(state, formData) {
  const title = formData.get("title");
  const content = formData.get("content");
  const userID = await CookieVal();
  const currentPost = state.currentPost;

  const user = await prisma.user.findUnique({
    where: { id: userID.userID },
  });

  if (!user) {
    return {
      error: "User not found",
    };
  }
  if (!title || !content) {
    return {
      error: "Title and content are required",
    };
  }

  const postSlugExist = await prisma.post.findUnique({
    where: {
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      NOT: { id: currentPost.id },
    },
  });

  if (postSlugExist) {
    return {
      error: "Post with same slug exist please change the post title",
      currentPost: state.currentPost,
      title: formData.get("title"),
      content: formData.get("content"),
      success: false,
    };
  }

  const post = await prisma.post.update({
    where: { slug: currentPost.slug },
    data: {
      title,
      content,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
    },
  });

  return {
    message: "Edit saved successfully",
    success: true,
    currentPost: post,
  };
}

export async function deletePost(state, formData) {
  const userID = await CookieVal();

  const user = await prisma.user.findUnique({
    where: { id: userID.userID },
  });

  if (!user) {
    return {
      error: "User not found",
    };
  }
  await prisma.post.delete({
    where: { slug: state.post },
  });

  redirect("/posts");
}
