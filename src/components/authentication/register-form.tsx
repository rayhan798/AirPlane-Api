"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; 
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";
import { Loader2, Rocket, User, Mail, Lock, ArrowRight } from "lucide-react";

interface ExtendedSignUpEmailOptions {
  name: string;
  email: string;
  password: string;
  image?: string;
  callbackURL?: string;
}

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export function RegisterForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter(); 

  const handleGoogleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "http://localhost:3000",
    });
  };

  const form = useForm({
    defaultValues: { name: "", email: "", password: "" },
    validators: { onSubmit: formSchema },
    onSubmit: async ({ value }) => {
      setIsPending(true);
      const toastId = toast.loading("Creating your account...");
      try {
        const { data, error } = await authClient.signUp.email({
          ...value,
        } as ExtendedSignUpEmailOptions);

        if (error) {
          toast.error(error.message, { id: toastId });
          return;
        }

        toast.success("Account Created Successfully! Redirecting to login...", { id: toastId });
        
        setTimeout(() => {
          router.push("/login");
        }, 1500);

      } catch (err) {
        toast.error("Something went wrong, please try again.", { id: toastId });
      } finally {
        setIsPending(false);
      }
    },
  });

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] flex flex-col justify-center items-center py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <Card className="w-full max-w-[620px] bg-white border border-gray-200/80 rounded-[28px] shadow-xl p-6 sm:p-8 relative overflow-hidden" {...props}>
        
        {/* Decorative Top Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-100 rounded-full blur-2xl pointer-events-none" />

        <CardHeader className="space-y-1 text-center p-0 mb-5 relative z-10">
          <div className="flex justify-center mb-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
              <div className="bg-[#5f3df0] p-1.5 rounded-full text-white flex items-center justify-center shadow-md">
                <Rocket className="h-4 w-4" />
              </div>
              <span>toxci</span>
            </Link>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Create an account
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">Enter your details below to join toxci</p>
        </CardHeader>

        <CardContent className="p-0 relative z-10">
          <form
            id="register-form"
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
          >
            <FieldGroup className="space-y-3">
              {/* Name Field */}
              <form.Field name="name">
                {(field) => (
                  <Field className="space-y-1">
                    <FieldLabel htmlFor={field.name} className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">
                      Full Name
                    </FieldLabel>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-gray-400">
                        <User className="h-4 w-4" />
                      </span>
                      <Input
                        placeholder="John Doe"
                        id={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="w-full bg-[#f8f9fa] text-slate-800 placeholder-gray-400 pl-11 pr-4 py-3 h-auto rounded-full text-[14px] outline-none border border-gray-200 transition-all focus:bg-white focus-visible:ring-2 focus-visible:ring-[#5f3df0]/30 focus-visible:border-[#5f3df0]"
                      />
                    </div>
                    <FieldError errors={field.state.meta.errors} className="text-xs text-red-500 pl-4" />
                  </Field>
                )}
              </form.Field>

              {/* Email Field */}
              <form.Field name="email">
                {(field) => (
                  <Field className="space-y-1">
                    <FieldLabel htmlFor={field.name} className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">
                      Email Address
                    </FieldLabel>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-gray-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <Input
                        placeholder="name@example.com"
                        type="email"
                        id={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="w-full bg-[#f8f9fa] text-slate-800 placeholder-gray-400 pl-11 pr-4 py-3 h-auto rounded-full text-[14px] outline-none border border-gray-200 transition-all focus:bg-white focus-visible:ring-2 focus-visible:ring-[#5f3df0]/30 focus-visible:border-[#5f3df0]"
                      />
                    </div>
                    <FieldError errors={field.state.meta.errors} className="text-xs text-red-500 pl-4" />
                  </Field>
                )}
              </form.Field>

              {/* Password Field */}
              <form.Field name="password">
                {(field) => (
                  <Field className="space-y-1">
                    <FieldLabel htmlFor={field.name} className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider">
                      Password
                    </FieldLabel>
                    <div className="relative flex items-center">
                      <span className="absolute left-4 text-gray-400">
                        <Lock className="h-4 w-4" />
                      </span>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        id={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className="w-full bg-[#f8f9fa] text-slate-800 placeholder-gray-400 pl-11 pr-4 py-3 h-auto rounded-full text-[14px] outline-none border border-gray-200 transition-all focus:bg-white focus-visible:ring-2 focus-visible:ring-[#5f3df0]/30 focus-visible:border-[#5f3df0]"
                      />
                    </div>
                    <FieldError errors={field.state.meta.errors} className="text-xs text-red-500 pl-4" />
                  </Field>
                )}
              </form.Field>
            </FieldGroup>
          </form>

          {/* Submit Button & Actions */}
          <div className="mt-5 space-y-2.5">
            <Button
              disabled={isPending}
              form="register-form"
              type="submit"
              className="w-full bg-[#0d0f17] hover:bg-black text-white font-medium py-3 h-auto rounded-full shadow-md transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer text-sm"
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin text-white" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>

            {/* Divider */}
            <div className="relative w-full py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-gray-500 font-medium text-[11px]">Or</span>
              </div>
            </div>

            {/* Google Login Button */}
            <Button
              onClick={handleGoogleLogin}
              variant="outline"
              type="button"
              className="w-full h-11 rounded-full border-gray-200 bg-white hover:bg-gray-50 text-slate-700 font-medium flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer text-sm"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span>Continue with Google</span>
            </Button>
          </div>

          {/* Footer Link */}
          <div className="text-center mt-5 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#5f3df0] hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}