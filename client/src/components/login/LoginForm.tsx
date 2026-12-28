"use client";
import { FormControl } from "../ui/form";
import { useForm } from "react-hook-form";
import { SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { FormField, FormItem, FormLabel } from "../ui/form";
import { FieldValues } from "react-hook-form";
import { Form } from "../ui/form";
import { Input } from "../ui/input";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { loginUser } from "@/services/AuthService";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { motion, useReducedMotion } from "framer-motion";
import LoadingSpinner from "../shared/LoadingSpinner";
import Link from "next/link";

const LoginForm = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const { setUser } = useUser();
  const prefersReducedMotion = useReducedMotion();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setLoading(true);
    const result = await loginUser(data);
    if (result?.success) {
      toast.success(result?.message);
      setUser(result?.data?.data);
      router.push("/");
      setLoading(false);
    } else {
      toast.error(result?.message);
      setLoading(false);
    }
  };
  const form = useForm();

  return loading ? (
    <LoadingSpinner className="min-h-screen" label="Signing in" showLabel />
  ) : (
    <section className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-4 py-8 sm:px-6">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(98, 195, 119, 0.22) 0%, rgba(98, 195, 119, 0.1) 45%, transparent 78%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.7, 1, 0.7], x: [-12, 12, -12] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="w-full max-w-md rounded-[28px] border border-[#e4ece5] bg-white/95 p-6 shadow-[0_28px_90px_-48px_rgba(40,70,46,0.3)] backdrop-blur-sm sm:p-9">
        <nav
          className="mb-9 flex items-center justify-between"
          aria-label="Main"
        >
          <Link href="/" className="logo inline-flex items-end gap-1 text-2xl">
            Classync <span className="mb-1 size-2 rounded-full bg-[#63c377]" />
          </Link>
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#526b57] transition-colors hover:bg-[#f1f7f2] hover:text-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            Home
          </Link>
        </nav>

        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5a7d65]">
            Welcome back
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#26332a]">
            Sign in to Classync
          </h1>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <FormField
              control={form.control}
              name="identification"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="text-[#39443c]">Email or ID</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="john@example.com"
                      {...field}
                      value={field.value || ""}
                      className="h-11 border-[#dfe7e0] placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="text-[#39443c]">Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      {...field}
                      value={field.value || ""}
                      className="h-11 border-[#dfe7e0] placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="mt-1 min-h-12 w-full rounded-full border-0 bg-[#62c377] px-6 text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.22)] transition-colors hover:bg-[#4eab60]"
            >
              Sign in
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </form>
        </Form>
        <p className="mt-6 text-center text-sm text-[#68736b]">
          New to Classync?{" "}
          <Link
            href="/register"
            className="font-medium text-[#4eab60] hover:text-[#3e8f4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginForm;
