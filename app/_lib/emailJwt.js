import { jwtVerify, SignJWT } from "jose";

const key = new TextEncoder().encode(process.env.JWT_SECRET);

export async function generateEmailToken(email) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);
}

export async function verifyEmailToken(token) {
  try {
    const { payload } = await jwtVerify(token, key);
    return payload.email;
  } catch (error) {
    return null;
  }
}
