import React, { Suspense } from "react";
import PostsSkeleton from "@/components/Posts/PostsSkeleton";
import Link from "next/link";
import { Frown } from "lucide-react";
import RenderPost from "@/components/Posts/RenderPost";
import prisma from "@/app/_lib/prisma";
import CookieVal from "@/app/_lib/cookieValue";

export default async function PostsPage() {
  const user = await CookieVal();

  const userData = await prisma.user.findUnique({
    where: { id: user.userID },
  });

  const { name } = userData || {};

  const posts = await prisma.post.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <div className="h-full flex flex-col items-center w-full gap-10">
      <div className="flex justify-between items-center w-full pb-4 border-b border-gray-200">
        <h1 className="text-3xl font-semibold">Welcome, {name}</h1>
        <Link href="/posts/create-post" className="btn btn-link">
          Create Post
        </Link>
      </div>
      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full gap-6">
          <Frown size={120} color="darkblue" />
          <p className="text-lg font-medium">No posts yet create some</p>
        </div>
      ) : (
        <Suspense fallback={<PostsSkeleton count={posts.length} />}>
          <RenderPost posts={posts} />
        </Suspense>
      )}
    </div>
  );
}
