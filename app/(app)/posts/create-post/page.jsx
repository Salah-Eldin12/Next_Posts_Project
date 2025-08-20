import React from "react";

import PostForm from "@/components/Posts/PostForm";

export default function CreatePost() {
  return (
    <section className="flex flex-col items-center w-full gap-10">
      <h1 className="text-3xl font-semibold">Create New Post</h1>
      <PostForm actionType="create" />
    </section>
  );
}
