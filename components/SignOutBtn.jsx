"use client";

import { Logout } from "@/app/(auth)/login/actions";
import React from "react";

export default function SignOutBtn() {
  async function handlelogout() {
    await Logout();
  }

  return (
    <form action={handlelogout}>
      <button type="submit" className="btn btn-link-secondary">
        Logout
      </button>
    </form>
  );
}
