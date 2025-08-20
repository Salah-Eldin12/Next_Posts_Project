import { cookies } from "next/headers";
import Link from "next/link";
import React from "react";
import SignOutBtn from "./SignOutBtn";

export default async function Navbar() {
  const cookie = await cookies();
  const session = cookie.get("session")?.value;

  return (
    <div className="navbar bg-base-100 shadow-sm container px-12 ">
      <div className="navbar-start">
        <Link href="/" className="text-xl">
          Salah Text
        </Link>
      </div>
      {session && (
        <div className="navbar-center">
          <Link href="/" className="btn btn-ghost">
            Home
          </Link>
          <Link href="/posts" className="btn btn-ghost">
            Posts
          </Link>
        </div>
      )}
      <div className="navbar-end gap-3">
        {session ? (
          <>
            <Link href="/profile" className="btn btn-link">
              Profile
            </Link>
            <SignOutBtn />
          </>
        ) : (
          <Link href="/login" className="btn btn-secondary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
}
