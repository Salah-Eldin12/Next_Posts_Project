"use client";

import { createPost, editPost } from "@/app/(app)/posts/actions";
import { useRouter } from "next/navigation";
import React, { useActionState, useEffect, useState } from "react";

export default function PostForm({ actionType, post, postContent, ref }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(
    actionType === "create" ? createPost : editPost,
    {
      message: "",
      error: "",
      success: "",
      currentPost: post,
    }
  );
  const [initialTitle, initialContent] = postContent || ["", ""];
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [localMsg, setLocalMsg] = useState();
  const [localErr, setLocalErr] = useState();

  const newPost = state.currentPost || state.newPost;

  useEffect(() => {
    if (state.success && actionType === "create") {
      setTitle("");
      setContent("");
      setLocalMsg(state.message);
      setTimeout(() => setLocalMsg(), 1000);
    }
    if (state.success && actionType === "edit") {
      setLocalMsg(state.message);

      setTimeout(() => {
        ref.current.checked = false;
        router.replace(`/posts/${newPost.slug}`);
      }, 500);
    }
    if (state.error) {
      setLocalErr(state.error);
      setTitle(state.title);
      setContent(state.content);
    }
  }, [state.success, newPost, state.title, state.content]);

  return (
    <section className="flex flex-col items-center w-full gap-10">
      {localErr && (
        <div className="alert alert-error bg-red-400 text-white">
          {localErr}
        </div>
      )}
      {localMsg && (
        <div className="alert alert-success bg-green-400 text-white">
          <span>{localMsg}</span>
        </div>
      )}
      <form
        action={action}
        className="flex flex-col items-start w-full max-w-md gap-6"
      >
        <div className="w-full flex flex-col gap-3">
          <label htmlFor="title">title</label>
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setLocalMsg();
              setLocalErr();
            }}
            type="text"
            name="title"
            id="title"
            placeholder="Type here"
            className="input input_cont"
          />
        </div>
        <div className="w-full flex flex-col gap-3">
          <label htmlFor="content">content</label>
          <textarea
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              setLocalMsg();
              setLocalErr();
            }}
            name="content"
            id="content"
            placeholder="Type here"
            rows={6}
            className="input_cont w-full p-3"
          ></textarea>
        </div>
        <div className="form_actions flex items-center gap-2">
          <button
            type="submit"
            className="btn btn-secondary"
            disabled={pending}
          >
            {pending ? (
              <span className="loading loading-sm " />
            ) : actionType === "create" ? (
              "Create"
            ) : (
              "Update"
            )}
          </button>
          {actionType === "edit" && (
            <label htmlFor="my_modal_1" className="btn btn-link ">
              Cancel
            </label>
          )}
        </div>
      </form>
    </section>
  );
}
