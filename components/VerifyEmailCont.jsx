"use client";
import React, { useState } from "react";
import BtnCleintAc from "@/components/BtnCleintAc";
import { MailCheck } from "lucide-react";

export default function VerifyEmailCont({ name }) {
  const [send, setSend] = useState(false);
  const userName = name;
  const handleRefresh = () => {
    window.location.reload();
  };
  
  return (
    <>
      <h1 className="text-2xl text-blue-900 font-bold">
        {send ? "Check your Email" : "Verify Email"}
      </h1>
      <MailCheck size={150} color="#1c398e " />
      <p className="text-gray-700 text-center">
        {send
          ? "Check your email we have send to you a verify email, the link will expire after 1h, if thier is no email send to you click resend link to resend the verification link"
          : `  Hello, ${name} to continue we need from you to verify your email 
        to verify to email click verify email and wait until we send to you and
        verification email`}
      </p>

      {send ? (
        <button onClick={handleRefresh} className="btn btn-primary">
          resend link
        </button>
      ) : (
        <BtnCleintAc
          send={send}
          setSend={setSend}
          style="text-base bg-blue-900"
          text={!send ? "verify email" : "Resend link"}
          type="verifyEmail"
          userName={userName}
        />
      )}
    </>
  );
}
