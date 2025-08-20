"use server";

import prisma from "@/app/_lib/prisma";
import { sendMail } from "@/app/_lib/nodeMailer";

export async function verifyEmail(state) {
  const userName = state.userName;

  const user = await prisma.user.findUnique({ where: { name: userName } });

  if (!user) return { error: "User not found", success: false };
  if (user.verified) return { error: "User already verified", success: false };

  await sendMail({
    sendTo: user.email,
    subject: "verify email",
    userName: user.name,
  });

  return { message: "Email sent to your email ", success: true };
}
