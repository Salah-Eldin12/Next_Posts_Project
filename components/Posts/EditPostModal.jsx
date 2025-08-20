"use client";

import { Pencil } from "lucide-react";
import React, { useRef } from "react";
import PostForm from "./PostForm";

export default function EditPostModal({ actionType, post, postContent, slug }) {
  const ref = useRef();

  return (
    <>
      <label
        htmlFor="my_modal_1"
        className="btn text-blue-800 bg-blue-300 rounded-lg font-semibold text-sm gap-2"
      >
        <Pencil size={18} />
        Edit Post
      </label>
      <input
        type="checkbox"
        id="my_modal_1"
        className="modal-toggle"
        ref={ref}
      />
      <div className="modal" role="dialog">
        <div className="modal-box bg-white flex flex-col gap-10">
          <h3 className="text-3xl font-semibold">Edit Post</h3>
          <PostForm
            actionType={actionType}
            post={post}
            postContent={postContent}
            slug={slug}
            ref={ref}
          />
        </div>
      </div>
    </>
  );
}
