"use client";

import { IClassroom } from "@/types/classroom";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useUser } from "@/context/UserContext";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  EllipsisVertical,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { useState } from "react";
import { deleteClassroom, leaveClassroom } from "@/services/Classroom";
import { toast } from "sonner";
import { motion, useReducedMotion } from "framer-motion";

const ClassroomCard = ({ classroom }: { classroom: IClassroom }) => {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleDeleteClassroom = async () => {
    setLoading(true);
    try {
      const result = await deleteClassroom(classroom._id);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveClassroom = async () => {
    setLoading(true);
    try {
      const result = await leaveClassroom(classroom._id);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const classDays = classroom.classDays ?? [];

  return (
    <article className="group relative isolate h-full overflow-hidden rounded-3xl p-px">
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          background:
            "linear-gradient(115deg, #62C377 0%, #dcefe0 20%, #8dce9a 38%, #f0f8f1 54%, #62C377 72%, #c8e8cf 88%, #62C377 100%)",
          backgroundSize: "220% 100%",
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { backgroundPosition: ["100% 50%", "-100% 50%"] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative h-full overflow-hidden rounded-[23px] bg-white shadow-[0_10px_36px_-26px_rgba(38,72,44,0.38)] transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_42px_-24px_rgba(61,131,75,0.34)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 15% 0%, rgba(98, 195, 119, 0.13), transparent 72%)",
          }}
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Classroom actions"
            className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-[#e4eee6] bg-white/90 text-[#68736b] shadow-sm transition hover:border-[#b8d5be] hover:bg-[#f7faf7] hover:text-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            <EllipsisVertical aria-hidden="true" className="size-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-36">
            <Button
              variant="outline"
              type="button"
              disabled={loading}
              onClick={
                user?.role === "student"
                  ? handleLeaveClassroom
                  : handleDeleteClassroom
              }
              className="w-full border-0 text-left text-sm text-red-600 shadow-none hover:bg-red-50 hover:text-red-700"
            >
              {loading ? (
                <Loader2 aria-label="Loading" className="size-4 animate-spin" />
              ) : user?.role === "student" ? (
                "Leave classroom"
              ) : (
                "Delete classroom"
              )}
            </Button>
          </DropdownMenuContent>
        </DropdownMenu>

        <Link
          href={`/my-classes/${classroom._id}`}
          className="relative flex h-full flex-col p-5 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#4eab60] sm:p-6"
        >
          <div className="flex items-center gap-2 pr-12">
            <span className="inline-flex min-h-7 items-center rounded-full border border-[#e4eee6] bg-[#f7faf7] px-3 text-xs font-semibold tracking-wide text-[#5A7D65]">
              {classroom.courseCode}
            </span>
          </div>

          <h2 className="mt-5 line-clamp-2 min-h-14 text-xl font-semibold leading-7 tracking-[-0.025em] text-[#26332a] transition-colors group-hover:text-[#4eab60]">
            {classroom.courseTitle}
          </h2>

          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#f7faf7] p-4">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf5ec] text-[#5A7D65]">
              <CalendarDays aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#818a83]">CLASS DAYS</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {classDays.length > 0 ? (
                  classDays.map((day) => (
                    <span
                      key={day}
                      className="rounded-md border border-[#e4eee6] bg-white px-2 py-1 text-xs font-medium text-[#526b57]"
                    >
                      {day}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-[#68736b]">
                    Schedule not set
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 px-1 py-1">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#f2f6f2] text-[#5A7D65]">
              <Clock3 aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#818a83]">CLASS TIME</p>
              <p className="mt-0.5 text-sm font-medium text-[#354238]">
                {classroom.startTime} – {classroom.endTime}
              </p>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#edf1ed] pt-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar className="size-10 border border-[#e4eee6]">
                <AvatarImage
                  src={classroom.faculty.profileImage}
                  alt={classroom.faculty.name}
                />
                <AvatarFallback className="bg-[#eaf5ec] text-sm font-medium text-[#4eab60]">
                  {classroom.faculty.name?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-xs text-[#818a83]">FACULTY</p>
                <p className="truncate text-sm font-medium text-[#354238]">
                  {classroom.faculty.name}
                </p>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#5A7D65] transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#eef7ef]"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
          <span className="sr-only">
            Open {classroom.courseTitle} classroom
          </span>
        </Link>
      </div>
    </article>
  );
};

export default ClassroomCard;
