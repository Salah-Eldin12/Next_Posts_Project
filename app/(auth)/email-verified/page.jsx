import React from "react";
import { MailCheck } from "lucide-react";
import prisma from "@/app/_lib/prisma";
import { verifyEmailToken } from "@/app/_lib/emailJwt";
import { redirect } from "next/navigation";
import { createSession } from "@/app/_lib/session";
import VerifyEmailLoginBtn from "@/components/VerifyEmailLoginBtn";

export default async function EmailVerified({ searchParams }) {
  const { token } = await searchParams;

  const EmailToken = await verifyEmailToken(token);

  if (!EmailToken) {
    redirect("/login");
  }
  const user = await prisma.user.update({
    where: { email: EmailToken },
    data: { verified: true },
  });

  const { name } = user;

  return (
    <section
      id="verify-email"
      className="w-full min-h-screen flex justify-center items-center h-full"
    >
      <div
        className="w-3xl border-2 shadow-md rounded-xl border-blue-900 h-4/6 flex
       flex-col justify-center items-center gap-6 px-6"
      >
        <h1 className="text-2xl text-blue-900 font-bold">Email verified </h1>
        <MailCheck size={150} color="#1c398e " />
        <p className="text-gray-700 text-center">
          Hello, {name} to continue we need from you to verify your email to
          verify to email click verify email and wait until we send to you and
          verification email`
        </p>

        <VerifyEmailLoginBtn user={user} />
      </div>
    </section>
  );
}
