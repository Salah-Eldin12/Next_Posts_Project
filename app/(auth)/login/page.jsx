import LoginForm from "@/components/LoginForm";

export default function Login() {
  return (
    <section
      className="flex flex-col items-center justify-center w-sm px-6 py-14  
      text-white bg-blue-800 rounded-lg shadow-md gap-8"
    >
      <h2 className="text-3xl font-semibold">Login</h2>
      <LoginForm />
    </section>
  );
}
