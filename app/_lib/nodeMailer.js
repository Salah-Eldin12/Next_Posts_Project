"use server";

import nodemailer from "nodemailer";
import { EmailTemplate } from "@/components/EmailTemplate";
import { render } from "@react-email/components";
import { generateEmailToken } from "./emailJwt";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GMAIL_PASSWORD,
  },
});

export async function sendMail({ sendTo, subject, userName }) {
  const token = await generateEmailToken(sendTo);
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}email-verified?token=${token}`;
  const emailHtml = await render(
    <EmailTemplate url={url} userName={userName} />
  );

  const info = await transporter.sendMail({
    from: "salah school12p@gmail.com",
    to: sendTo,
    subject: subject,
    html: emailHtml,
  });

  return info;
}
