"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const questions = [
  {
    question: "What is Classync?",
    answer:
      "Classync is a classroom management platform that brings class materials, attendance, schedules, and communication together in one organized space.",
  },
  {
    question: "Who can use Classync?",
    answer:
      "Classync is designed for both faculty and students. Faculty can create and manage classrooms, while students can join classes and keep up with their learning.",
  },
  {
    question: "How do students join a classroom?",
    answer:
      "Faculty share a classroom code with their students. Students can enter that code from the Join Class page to access the classroom.",
  },
  {
    question: "How is attendance recorded?",
    answer:
      "Faculty generate a QR code for a class session, and enrolled students scan it to mark their attendance. Attendance records are available in the classroom.",
  },
  {
    question: "Where can students find class materials?",
    answer:
      "Faculty can share files, links, and other learning materials in a classroom. Students can return to that classroom to access them whenever they need.",
  },
]

const HomeSections = () => {
  const [openQuestion, setOpenQuestion] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <section
        id="faq"
        className="relative isolate overflow-hidden border-y border-[#e7ece8] bg-[#f7f9f7] px-4 py-16 sm:px-8 md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 18% 35%, rgba(99, 195, 119, 0.07), transparent 44%), radial-gradient(ellipse at 85% 70%, rgba(90, 125, 101, 0.055), transparent 42%)",
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
          >
            <p className="mb-4 flex items-center gap-2 text-sm font-medium text-[#5A7D65]">
              <span className="size-2 rounded-full bg-[#63c377]" />
              A few helpful answers
            </p>
            <h2 className="max-w-lg text-4xl font-semibold tracking-tight text-[#26332a] sm:text-5xl">
              Questions, <span className="text-[#5A7D65]">answered.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#68736b]">
              A quick guide to how Classync helps faculty and students keep
              every class moving together.
            </p>

            <div className="mt-9 rounded-3xl border border-[#e7ece8] bg-white p-6 sm:p-8">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#5A7D65]">
                MADE FOR EVERY CLASS
              </span>
              <h3 className="mt-4 text-2xl font-medium leading-snug tracking-tight text-[#26332a]">
                More time for learning. Less time keeping track.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#68736b]">
                Keep class materials, attendance, and communication in one
                simple place.
              </p>
              <Link
                href="/how-to"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#63c377] px-5 text-sm font-medium text-white transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
              >
                See how it works
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </motion.div>

          <div className="space-y-3">
            {questions.map(({ question, answer }, index) => (
              <motion.div
                key={question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: "easeOut",
                }}
                className="relative isolate overflow-hidden rounded-2xl p-px"
              >
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(110deg, #62C377 0%, #b7dfbf 18%, #62C377 32%, #dcefe0 48%, #62C377 64%, #c8e8cf 82%, #62C377 100%)",
                    backgroundSize: "220% 100%",
                  }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { backgroundPosition: ["100% 50%", "-100% 50%"] }
                  }
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <div className="relative rounded-[15px] bg-white px-5 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={openQuestion === index}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenQuestion(index)}
                    className="flex min-h-[4.5rem] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#303b33] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#63c377] sm:text-lg"
                  >
                    {question}
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[#5A7D65] transition-colors ${
                        openQuestion === index ? "bg-[#eef5ef]" : ""
                      }`}
                    >
                      <motion.span
                        animate={{ rotate: openQuestion === index ? 45 : 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.2,
                        }}
                        className="flex"
                      >
                        <Plus aria-hidden="true" className="size-5" />
                      </motion.span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openQuestion === index && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-[#68736b] sm:text-base">
                          {answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <motion.footer
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="px-4 pb-8 pt-12 sm:px-8 md:pt-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-[#e7ece8] pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Link
                href="/"
                className="logo inline-flex items-end gap-1 text-3xl"
              >
                Classync <span className="mb-1 size-2.5 rounded-full bg-[#63c377]" />
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-6 text-[#68736b]">
                A calmer, more connected way to manage everyday classroom life.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#303b33]">Explore</h2>
              <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-3">
                <Link
                  href="/about"
                  className="w-fit text-sm text-[#68736b] transition-colors hover:text-[#4eab60]"
                >
                  About Classync
                </Link>
                <Link
                  href="/how-to"
                  className="w-fit text-sm text-[#68736b] transition-colors hover:text-[#4eab60]"
                >
                  How it works
                </Link>
                <Link
                  href="/#faq"
                  className="w-fit text-sm text-[#68736b] transition-colors hover:text-[#4eab60]"
                >
                  FAQs
                </Link>
              </nav>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#303b33]">Get started</h2>
              <nav aria-label="Getting started" className="mt-4 flex flex-col gap-3">
                <Link
                  href="/create-classroom"
                  className="w-fit text-sm text-[#68736b] transition-colors hover:text-[#4eab60]"
                >
                  Create a class
                </Link>
                <Link
                  href="/join-classroom"
                  className="w-fit text-sm text-[#68736b] transition-colors hover:text-[#4eab60]"
                >
                  Join a class
                </Link>
              </nav>
            </div>
          </div>

          <p className="pt-6 text-xs text-[#818a83]">
            © {new Date().getFullYear()} Classync. Built for better learning.
          </p>
        </div>
      </motion.footer>
    </>
  )
}

export default HomeSections
