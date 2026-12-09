import ClassroomCard from "@/components/classroom/ClassroomCard";
import JoinClassroomLink from "@/components/classroom/JoinClassroomLink";
import { getMyClasses } from "@/services/Classroom";
import { IClassroom } from "@/types/classroom";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const MyClassesPage = async () => {
  const myClasses = await getMyClasses();
  const classrooms = myClasses?.data ?? [];

  return (
    <main className="relative isolate min-h-[70vh] overflow-hidden bg-white px-4 pb-20 pt-10 sm:px-8 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-112"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(98, 195, 119, 0.13), transparent 75%)",
        }}
      />
      <section className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col gap-6 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[#5A7D65]">
              <span className="size-2 rounded-full bg-[#63c377]" />
              YOUR LEARNING SPACE
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#26332a] sm:text-5xl">
              My classrooms
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#68736b] sm:text-base">
              Keep your class schedule, instructors, and learning materials
              together in one place.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e4eee6] bg-white px-4 text-sm text-[#526b57] shadow-sm">
              <BookOpen aria-hidden="true" className="size-4 text-[#5A7D65]" />
              {classrooms.length}{" "}
              {classrooms.length === 1 ? "class" : "classes"}
            </span>
            <JoinClassroomLink />
          </div>
        </div>

        {classrooms.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {classrooms.map((classroom: IClassroom) => (
              <ClassroomCard key={classroom._id} classroom={classroom} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#dce9de] bg-[#f7faf7] px-6 py-16 text-center sm:py-20">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#eaf5ec] text-[#4eab60]">
              <BookOpen aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#303b33]">
              Your classrooms will show up here
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#68736b]">
              Join a class with the code shared by your faculty to see its
              schedule and materials.
            </p>
            <Link
              href="/join-classroom"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#63c377] px-5 text-sm font-medium text-white transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
            >
              Join a class
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default MyClassesPage;
