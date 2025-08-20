import CookieVal from "@/app/_lib/cookieValue";
import prisma from "@/app/_lib/prisma";
import BtnCleintAc from "@/components/BtnCleintAc";
import EditPostModal from "@/components/Posts/EditPostModal";
import { Pencil } from "lucide-react";
import Link from "next/link";
import React from "react";

export default async function PostPage({ params }) {
  const { post_slug } = await params;
  const user = await CookieVal();

  const post = await prisma.post.findUnique({
    where: { slug: post_slug },
    include: { author: true },
  });

  if (!post) {
    return <div>Post not found</div>;
  }

  const { title, content, author, createdAt, slug } = post;
  const { name, id } = author;
  const isAuthor = user && user.userID === id;

  return (
    <section className=" flex justify-between gap-4 w-full h-full ">
      <div id="post_content" className="w-4/6 flex flex-col gap-5">
        <h1 className="text-4xl font-semibold capitalize ">{title}</h1>
        <p className="text-base/7 ">{content}</p>
        {isAuthor && (
          <div className="flex items-center gap-3">
            <EditPostModal
              actionType="edit"
              post={post}
              slug={slug}
              postContent={[title, content]}
            />
            <BtnCleintAc post={post_slug} />
          </div>
        )}
      </div>
      <aside
        id="post_data"
        className="flex flex-col gap-5 px-10 py-10 rounded-xl bg-zinc-600 text-white"
      >
        <p className="text-base">
          Created by
          <Link
            href={"/author/" + name}
            className="text-blue-300 uppercase font-semibold underline mx-1 "
          >
            {name}
          </Link>
        </p>
        <p className="text-base">
          Created at
          <span className="text-blue-300 uppercase font-semibold mx-1">
            {createdAt.toLocaleDateString("en-US", {
              day: "numeric",
              month: "numeric",
              year: "numeric",
            })}
          </span>
        </p>
      </aside>
    </section>
  );
}
