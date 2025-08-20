import { cookies } from "next/headers";
import { decrypt } from "./session";

export default async function CookieVal() {
  const cookiesStore = await cookies();
  const sessionCookie = cookiesStore.get("session")?.value;
  const userID = await decrypt(sessionCookie);
  return userID;
}
