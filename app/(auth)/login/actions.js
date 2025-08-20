"use server";

import prisma from "@/app/_lib/prisma";
import { createSession, deleteSession } from "@/app/_lib/session";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function Login(state, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: "Missing fields" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "User not registered" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return { error: "Email or password is incorrect" };
  }

  if (!user.verified) {
    redirect(`/verify-email/${user.name}`);
  }
  // create session
  await createSession(user.id);
}

export async function Logout() {
  await deleteSession();
}
