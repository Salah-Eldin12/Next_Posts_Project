"use server";

import prisma from "@/app/_lib/prisma";
import { createSession } from "@/app/_lib/session";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function createUser(state, formData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: "Missing fields" };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });
  redirect(`/verify-email/${user.name}`);
}
