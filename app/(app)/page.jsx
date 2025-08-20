import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center p-24 container gap-5 h-full">
      <h1 className="text-2xl ">Hello</h1>
      <div className="flex gap-4">
        <Link className="text-base underline" href="/register">
          Register
        </Link>
        |
        <Link className="text-base underline" href="/login">
          Login
        </Link>
      </div>
    </section>
  );
}
