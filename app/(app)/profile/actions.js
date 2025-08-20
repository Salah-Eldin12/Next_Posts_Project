"use server";

import CookieVal from "@/app/_lib/cookieValue";
import prisma from "@/app/_lib/prisma";
import bcrypt from "bcryptjs";

export default async function resetPassword(state, fomrData) {
  const userID = await CookieVal();
  const password = fomrData.get("password");

  const user = await prisma.user.findUnique({ where: { id: userID.userID } });

  if (!user) return { error: "user not found" };
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.update({
    where: { id: userID.userID },
    data: { password: hashedPassword },
  });

  return { message: "Password Saved" };
}
