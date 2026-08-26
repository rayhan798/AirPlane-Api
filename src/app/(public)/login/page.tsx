import { LoginForm } from "@/components/authentication/login-form";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-[#f8f9fa]">
      <div className="w-full max-w-xl">
        <LoginForm />
      </div>
    </div>
  );
}