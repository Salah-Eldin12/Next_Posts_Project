"use client";
import verifyLogin from "@/app/(auth)/email-verified/actions";
import React, { useActionState } from "react";

export default function VerifyEmailLoginBtn({ user }) {
  const [state, action, pending] = useActionState(verifyLogin, {
    user,
  });
  return (
    <form action={action}>
      <button type="submit" disabled={pending} className="btn btn-primary">
        {pending ? (
          <span className="loading loading-sm " />
        ) : (
          "Go to posts page"
        )}
      </button>
    </form>
  );
}
