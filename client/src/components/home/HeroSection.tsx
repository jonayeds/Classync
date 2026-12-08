"use client";

import dashboard from "@/assets/images/dashboard.png";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pb-14 pt-12 sm:px-8 sm:pt-16 md:pb-20 md:pt-20">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[23rem] -z-10 h-[34rem] w-[min(120vw,100rem)] -translate-x-1/2"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 46%, rgba(98, 195, 119, 0.24) 0%, rgba(98, 195, 119, 0.12) 40%, rgba(98, 195, 119, 0) 76%)",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.04, 1], opacity: [0.82, 1, 0.82], y: [0, -8, 0] }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#e4eee6] bg-white px-4 py-2 text-xs font-medium tracking-wide text-[#526b57] shadow-sm sm:text-sm"
        >
          <span className="size-2 rounded-full bg-[#62C377]" />
          FOR FACULTY AND STUDENTS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="mt-7 max-w-4xl text-4xl font-extralight leading-[1.08] tracking-[-0.045em] text-[#18221a] sm:text-6xl md:text-7xl"
        >
          Bring the whole class
          <br className="hidden sm:block" /> into{" "}
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, clipPath: "inset(0 100% 0 0)" }
            }
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative inline-block font-serif font-normal italic tracking-[-0.055em] text-[#62C377]"
          >
            sync.
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.92,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute -bottom-1 left-1 right-0 h-[2px] origin-left rounded-full bg-[#62C377]/55 sm:-bottom-2 sm:h-[3px]"
            />
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: prefersReducedMotion ? 0 : 0.18,
          }}
          className="mt-5 max-w-2xl text-sm leading-7 text-[#68736b] sm:text-base"
        >
          Classync brings class materials, attendance, schedules, and
          communication together, so everyone can spend more time focused on
          learning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            delay: prefersReducedMotion ? 0 : 0.26,
          }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/register"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#62C377] px-6 text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.22)] transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            Get started
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            href="/how-to"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#e1e9e2] bg-white px-6 text-sm font-medium text-[#354238] transition-colors hover:border-[#b8d5be] hover:bg-[#f7faf7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            See how it works
          </Link>
        </motion.div>
      </div>

      <motion.figure
        initial={{ opacity: 0, y: 32, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.7,
          delay: prefersReducedMotion ? 0 : 0.34,
          ease: "easeOut",
        }}
        className="relative mx-auto mt-24 max-w-6xl sm:mt-32 md:mt-40"
      >
        <div className="relative rounded-2xl border border-[#dfe9e1] bg-white/90 p-1.5 shadow-[0_28px_90px_-42px_rgba(98,195,119,0.8)] sm:rounded-[28px] sm:p-3">
          <div className="aspect-[16/9] overflow-hidden rounded-xl bg-[#f3f8f4] sm:rounded-[20px]">
            <Image
              src={dashboard}
              alt="Classync dashboard showing a weekly class routine"
              priority
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="h-full w-full object-cover object-[center_88%]"
            />
          </div>
        </div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-2 top-[30%] z-10 hidden items-center gap-3 rounded-2xl border border-[#e4eee6] bg-white/95 px-4 py-3 shadow-[0_12px_34px_rgba(40,70,46,0.10)] backdrop-blur sm:flex lg:-left-12"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#eef7ef] text-[#4eab60]">
            <BookOpen aria-hidden="true" className="size-4" />
          </span>
          <span className="text-left">
            <span className="block text-xs font-semibold text-[#303b33]">
              Class materials
            </span>
            <span className="mt-0.5 block text-[11px] text-[#818a83]">
              Together in one place
            </span>
          </span>
        </motion.div>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-2 top-[58%] z-10 hidden items-center gap-3 rounded-2xl border border-[#e4eee6] bg-white/95 px-4 py-3 shadow-[0_12px_34px_rgba(40,70,46,0.10)] backdrop-blur sm:flex lg:-right-12"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#eef7ef] text-[#4eab60]">
            <CalendarDays aria-hidden="true" className="size-4" />
          </span>
          <span className="text-left">
            <span className="block text-xs font-semibold text-[#303b33]">
              Class routine
            </span>
            <span className="mt-0.5 block text-[11px] text-[#818a83]">
              Clear at a glance
            </span>
          </span>
        </motion.div>
        <figcaption className="sr-only">
          Preview of the Classync classroom dashboard.
        </figcaption>
      </motion.figure>
    </section>
  );
};

export default HeroSection;
