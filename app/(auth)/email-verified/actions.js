"use server";

import { createSession } from "@/app/_lib/session";

export default async function verifyLogin(state) {
  const user = state.user;

  await createSession(user.id);
}
