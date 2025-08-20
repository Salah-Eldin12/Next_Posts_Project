"use client";
import { deletePost } from "@/app/(app)/posts/actions";
import { verifyEmail } from "@/app/(auth)/verify-email/actions";
import { Trash } from "lucide-react";
import React, { useActionState, useEffect } from "react";

export default function BtnCleintAc({
  post,
  text,
  style,
  type,
  userName,
  setSend,
}) {
  const [state, action, pending] = useActionState(
    type ? type === "verifyEmail" && verifyEmail : deletePost,
    {
      error: "",
      message: "",
      post,
      userName,
    }
  );
  const { error, success } = state;

  useEffect(() => {
    if (success) {
      setSend(true);
    }
  }, [success]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <button
        type="submit"
        disabled={pending}
        className={
          style
            ? style
            : "btn bg-red-300 text-red-600 rounded-lg font-semibold flex items-center gap-2 text-sm "
        }
      >
        {pending ? (
          <span className="loading loading-sm " />
        ) : text ? (
          text
        ) : (
          <span className="flex items-center gap-2">
            <Trash size={18} /> Delete
          </span>
        )}
      </button>
      {error && (
        <div id="message">
          <span
            className={` rounded-lg ${"bg-red-300 text-red-700 py-2 px-4 "}`}
          >
            {error}
          </span>
        </div>
      )}
    </form>
  );
}
