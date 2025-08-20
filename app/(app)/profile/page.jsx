import React, { Suspense } from "react";
import ResetPassModal from "@/components/ResetPassModal";
import PostsSkeleton from "@/components/Posts/PostsSkeleton";
import RenderPost from "@/components/Posts/RenderPost";
import CookieVal from "@/app/_lib/cookieValue";
import prisma from "@/app/_lib/prisma";

export default async function page() {
  const userID = await CookieVal();

  const user = await prisma.user.findUnique({
    where: {
      id: userID.userID,
    },
    include: {
      posts: true,
    },
  });
  const { name, email, posts, id } = user;

  const isAuthored = userID.userID === id;
  return (
    <section className="w-full h-full flex flex-col items-center gap-5">
      <h1 className="text-2xl capitalize font-semibold">{name}</h1>

      {isAuthored && <ResetPassModal />}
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
