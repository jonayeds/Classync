"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import ImageInput from "../shared/ImageInput";
import { useState } from "react";
import { uploadImage } from "@/services/imageUploader";
import { Select } from "@radix-ui/react-select";
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { getUser, registerUser } from "@/services/AuthService";
import { toast } from "sonner";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck2,
  UsersRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { motion, useReducedMotion } from "framer-motion";
import LoadingSpinner from "../shared/LoadingSpinner";
import Link from "next/link";

const RegisterForm = () => {
  const [image, setImage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const { setIsLoading, setUser } = useUser();
  const prefersReducedMotion = useReducedMotion();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setLoading(true);
    setIsLoading(true);
    if (image) {
      const imageUrl = await uploadImage(image);
      data.profileImage = imageUrl;
    }
    console.log(data.profileImage);
    const result = await registerUser(data);
    if (result?.success) {
      toast.success(result.message);
      const user = await getUser();
      setUser(user);
      setIsLoading(false);
      router.push("/");
    } else {
      toast.error(result.message);
    }
    setLoading(false);
  };
  const form = useForm();

  return loading ? (
    <LoadingSpinner
      className="min-h-screen"
      label="Creating your account"
      showLabel
    />
  ) : (
    <section className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#fbfdfb] px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 58% at 15% 18%, rgba(98, 195, 119, 0.16) 0%, rgba(98, 195, 119, 0.07) 42%, transparent 76%), radial-gradient(ellipse 64% 55% at 88% 82%, rgba(90, 125, 101, 0.09) 0%, transparent 72%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.035, 1], opacity: [0.8, 1, 0.8], y: [0, -6, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          ease: "easeOut",
        }}
        className="grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-[#e4ece5] bg-white shadow-[0_28px_90px_-48px_rgba(40,70,46,0.3)] lg:grid-cols-[0.82fr_1.18fr]"
      >
        <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#eef8ef] via-[#f7fbf7] to-white p-7 sm:p-10 lg:p-12">
          <div className="relative z-10">
            <Link
              href="/"
              className="logo inline-flex items-end gap-1 text-2xl"
            >
              Classync{" "}
              <span className="mb-1 size-2 rounded-full bg-[#63c377]" />
            </Link>
            <p className="mt-14 text-xs font-semibold uppercase tracking-[0.18em] text-[#5a7d65] sm:mt-20">
              A better rhythm for every class
            </p>
            <h1 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-[-0.035em] text-[#26332a] sm:text-4xl">
              Bring your learning community together.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#68736b] sm:text-base">
              Create your account to keep class materials, schedules, and
              communication in sync.
            </p>
          </div>

          <div className="relative z-10 mt-10 space-y-5 border-t border-[#dce9de] pt-7">
            <div className="flex items-center gap-3 text-sm text-[#526b57]">
              <BookOpenCheck
                aria-hidden="true"
                className="size-5 shrink-0 text-[#4eab60]"
              />
              Class materials in one organized place
            </div>
            <div className="flex items-center gap-3 text-sm text-[#526b57]">
              <CalendarCheck2
                aria-hidden="true"
                className="size-5 shrink-0 text-[#4eab60]"
              />
              Schedules that keep everyone on track
            </div>
            <div className="flex items-center gap-3 text-sm text-[#526b57]">
              <UsersRound
                aria-hidden="true"
                className="size-5 shrink-0 text-[#4eab60]"
              />
              One connected space for faculty and students
            </div>
          </div>
        </aside>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-7">
            <p className="text-sm font-medium text-[#5a7d65]">Get started</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#26332a] sm:text-3xl">
              Create your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#68736b]">
              Enter your details to set up your Classync profile.
            </p>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid gap-x-5 gap-y-5 sm:grid-cols-2"
            >
              <div className="flex items-center gap-4 sm:col-span-2">
                <ImageInput image={image} setImage={setImage} />
                <div>
                  <p className="text-sm font-medium text-[#303b33]">
                    Profile photo
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#818a83]">
                    Add a JPG image, up to 5 MB.
                  </p>
                </div>
              </div>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#39443c]">Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="John Doe"
                        {...field}
                        value={field.value || ""}
                        className="h-11 border-[#dfe7e0] bg-white placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="id"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#39443c]">ID</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="2023000000***"
                        {...field}
                        value={field.value || ""}
                        className="h-11 border-[#dfe7e0] bg-white placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#39443c]">Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        {...field}
                        value={field.value || ""}
                        className="h-11 border-[#dfe7e0] bg-white placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-[#39443c]">Your Role</FormLabel>
                    <Select
                      {...field}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <FormControl>
                        <SelectTrigger className="h-11 w-full border-[#dfe7e0] bg-white focus:ring-[#62c377]/20">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="border border-[#e4ece5] bg-white">
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="faculty">Faculty</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="w-full sm:col-span-2">
                    <FormLabel className="text-[#39443c]">Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        {...field}
                        value={field.value || ""}
                        className="h-11 border-[#dfe7e0] bg-white placeholder:text-[#a0a9a2] focus-visible:border-[#62c377] focus-visible:ring-[#62c377]/20"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <p className=" text-center text-sm text-[#68736b] sm:col-span-2">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-medium text-[#4eab60] hover:text-[#3e8f4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
                >
                  Sign in
                </Link>
              </p>
              <Button
                type="submit"
                className="mt-1 min-h-12 w-full rounded-full border-0 bg-[#62c377] px-6 text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.22)] transition-colors hover:bg-[#4eab60] sm:col-span-2"
              >
                Create account
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </form>
          </Form>
        </div>
      </motion.div>
    </section>
  );
};

export default RegisterForm;
