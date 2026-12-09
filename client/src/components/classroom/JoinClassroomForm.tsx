"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { ArrowRight, BookOpen, KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import { joinClassroom } from "@/services/Classroom";
import { motion, useReducedMotion } from "framer-motion";

type JoinClassroomValues = {
  joiningCode: string;
};

const JoinClassroomForm = () => {
  const { isLoading, setIsLoading } = useUser();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const onSubmit: SubmitHandler<JoinClassroomValues> = async (data) => {
    setIsLoading(true);
    try {
      const result = await joinClassroom(data);
      if (result?.success) {
        toast.success(result.message);
        router.push("/");
      } else {
        toast.error(result?.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const form = useForm<JoinClassroomValues>({
    defaultValues: { joiningCode: "" },
  });

  return (
    <section className="relative isolate w-full max-w-5xl overflow-hidden px-4 py-10 sm:px-8 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 60% at 75% 40%, rgba(98, 195, 119, 0.12), transparent 76%)",
        }}
      />
      <div className="mx-auto grid max-w-4xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#5A7D65]">
            <span className="size-2 rounded-full bg-[#63c377]" />
            A PLACE FOR EVERY CLASS
          </p>
          <h1 className="max-w-lg text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#26332a] sm:text-5xl">
            Find your class.
            <span className="mt-1 block font-serif font-normal italic text-[#62C377]">
              Get in sync.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#68736b] sm:text-base">
            Enter the classroom code your faculty shared with you to bring your
            schedule, materials, and class updates together.
          </p>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#e4eee6] bg-white/80 p-4 shadow-sm">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eef7ef] text-[#5A7D65]">
              <BookOpen aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium text-[#354238]">
                Don&apos;t have a code yet?
              </p>
              <p className="mt-1 text-sm leading-5 text-[#68736b]">
                Ask your faculty for the classroom joining code.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="relative isolate rounded-3xl p-px"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{
              background:
                "linear-gradient(125deg, #62C377, #e1f0e3 32%, #a8d9b1 64%, #62C377)",
            }}
          />
          <div
            aria-busy={isLoading}
            className="relative overflow-hidden rounded-[23px] bg-white p-6 shadow-[0_20px_60px_-34px_rgba(47,97,56,0.28)] sm:p-8"
          >
            {isLoading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-white/90 backdrop-blur-[2px]">
                <Loader2
                  aria-label="Joining classroom"
                  className="size-8 animate-spin text-[#4eab60]"
                />
                <p className="text-sm font-medium text-[#526b57]">
                  Joining your classroom…
                </p>
              </div>
            )}

            <div className="mb-7">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[#eef7ef] text-[#4eab60]">
                <KeyRound aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#26332a]">
                Join a classroom
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#68736b]">
                Enter your code below to get started.
              </p>
            </div>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="joiningCode"
                  rules={{ required: "Enter the joining code to continue." }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-[#354238]">
                        Classroom code
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="e.g. ozol"
                          disabled={isLoading}
                          {...field}
                          value={field.value || ""}
                          className="h-12 rounded-xl border-[#dce7de] bg-[#fbfdfb] px-4 text-base tracking-wide placeholder:font-normal placeholder:tracking-normal placeholder:text-[#9aa49c] focus-visible:border-[#8bc996] focus-visible:ring-[#62c377]/20"
                        />
                      </FormControl>
                      <FormDescription className="text-xs text-[#818a83]">
                        The code is provided by your faculty.
                      </FormDescription>
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="min-h-12 w-full rounded-full bg-[#63c377] text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.2)] transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
                >
                  Join classroom
                  <ArrowRight aria-hidden="true" className="ml-1 size-4" />
                </Button>
              </form>
            </Form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinClassroomForm;
