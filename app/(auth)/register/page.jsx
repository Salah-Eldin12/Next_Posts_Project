import RegisterForm from "@/components/RegisterForm";

export default function Register() {
  return (
    <section
      className="flex flex-col items-center justify-between w-sm px-6 py-10
      text-white bg-blue-800 rounded-lg shadow-md gap-8"
    >
      <h2 className="text-3xl font-semibold">Register</h2>
      <RegisterForm />
    </section>
  );
}
