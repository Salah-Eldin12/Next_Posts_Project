import VerifyEmailCont from "@/components/VerifyEmailCont";
import React from "react";

export default async function VerifyEmail({ params }) {
  const { name } = await params;

  return (
    <section
      id="verify-email"
      className="w-full min-h-screen flex justify-center items-center h-full"
    >
      <div
        className="w-3xl border-2 shadow-md rounded-xl border-blue-900 h-4/6 flex
       flex-col justify-center items-center gap-6 px-6"
      >
        <VerifyEmailCont name={name} />
      </div>
    </section>
  );
}
