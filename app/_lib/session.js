import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const key = new TextEncoder().encode(process.env.JWT_SECRET);

const cookie = {
  name: "session",
  options: {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  },
  duration: 60 * 60 * 2 * 1000, // 2 hours
};

export async function encrypt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + 60 * 60 * 2)
    .sign(key);
}

export async function decrypt(session) {
  try {
    const { payload } = await jwtVerify(session, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return null;
  }
}

export async function createSession(userID) {
  const cookiesStore = await cookies();
  const expiresAt = new Date(Date.now() + cookie.duration);
  const session = await encrypt({ userID });

  cookiesStore.set(cookie.name, session, {
    ...cookie.options,
    expires: expiresAt,
  });
  redirect("/posts");
}

export async function verifySession() {
  const cookiesStore = await cookies();
  const sessionCookie = cookiesStore.get(cookie.name)?.value;
  const session = await decrypt(sessionCookie);

  if (!session?.userID) {
    redirect("/login");
  }
  return { userID: session.userID };
}

export async function deleteSession() {
  const cookiesStore = await cookies();
  cookiesStore.delete(cookie.name);
  redirect("/login");
}
