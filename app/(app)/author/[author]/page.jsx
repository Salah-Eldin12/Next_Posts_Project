import prisma from "@/app/_lib/prisma";
import PostsSkeleton from "@/components/Posts/PostsSkeleton";
import RenderPost from "@/components/Posts/RenderPost";
import React, { Suspense } from "react";

export default async function page({ params }) {
  const { author } = await params;

  const authorData = await prisma.user.findUnique({
    where: {
      name: author,
    },
    include: {
      posts: true,
    },
  });

  const { name, email, posts } = authorData;


  return (
    <section className="w-full h-full flex flex-col items-center gap-5">
      <h1 className="text-2xl capitalize font-semibold">{name}</h1>
      {posts.length > 0 && (
        <>
          <span className="w-full text-start text-xl font-medium pb-2 border-b border-gray-400">
            Your Posts
          </span>
          <Suspense fallback={<PostsSkeleton count={posts.length} />}>
            <RenderPost posts={posts} />
          </Suspense>
        </>
      )}
    </section>
  );
}
