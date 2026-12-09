"use client";

import { Button } from "@/components/ui/button";
import { sendChatrequest } from "@/services/Chat/intex";
import { IClassroom } from "@/types/classroom";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  MessageCircle,
  QrCode,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const ClassroomBanner = ({
  classroom,
  role,
}: {
  classroom: IClassroom;
  role: string;
}) => {
  const handleRequestChat = async () => {
    const id = toast.loading("Sending chat request...");
    const result = await sendChatrequest(classroom._id);
    if (result.success) {
      toast.success(result?.message, {
        id,
      });
    } else {
      toast.error(result?.message, { id });
    }
  };
  return (
    <section className="relative isolate mb-8 overflow-hidden rounded-3xl border border-[#e4eee6] bg-white shadow-[0_20px_60px_-38px_rgba(47,97,56,0.3)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 75% at 0% 0%, rgba(98, 195, 119, 0.16), transparent 72%), radial-gradient(ellipse 45% 80% at 100% 100%, rgba(98, 195, 119, 0.08), transparent 75%)",
        }}
      />
      <div className="relative grid gap-7 p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10 lg:p-10">
        <div className="min-w-0">
          <div className="inline-flex min-h-8 items-center gap-2 rounded-full border border-[#e4eee6] bg-white/90 px-3 text-xs font-semibold tracking-wide text-[#5A7D65] shadow-sm">
            <BookOpen aria-hidden="true" className="size-4" />
            {classroom.courseCode}
          </div>
          <h1 className="mt-5 max-w-full  wrap-break-word text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#26332a] sm:text-4xl lg:text-5xl">
            {classroom.courseTitle}
          </h1>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e7ece8] bg-white/80 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#818a83]">
                <CalendarDays
                  aria-hidden="true"
                  className="size-4 text-[#5A7D65]"
                />
                CLASS DAYS
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {classroom.classDays.map((day) => (
                  <span
                    key={day}
                    className="rounded-md border border-[#e4eee6] bg-[#f7faf7] px-2.5 py-1 text-xs font-medium text-[#526b57]"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#e7ece8] bg-white/80 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#818a83]">
                <Clock3 aria-hidden="true" className="size-4 text-[#5A7D65]" />
                CLASS TIME
              </div>
              <p className="mt-3 text-sm font-medium text-[#354238]">
                {classroom.startTime} – {classroom.endTime}
              </p>
            </div>
          </div>
        </div>

        <aside className="flex w-full flex-col gap-4 rounded-2xl border border-[#e4eee6] bg-white/90 p-5 shadow-sm lg:w-64">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#818a83]">
              CLASSROOM CODE
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-[0.12em] text-[#354238]">
              {classroom.joiningCode}
            </p>
            <p className="mt-1 text-xs text-[#818a83]">
              Share this code with students.
            </p>
          </div>
          {role === "faculty" ? (
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#63c377] px-4 text-sm font-medium text-white transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
              href={`/my-classes/${classroom._id}/attendance-qr-code`}
            >
              <QrCode aria-hidden="true" className="size-4" />
              Attendance QR
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <Button
              onClick={handleRequestChat}
              className="min-h-11 rounded-full bg-[#63c377] text-sm font-medium text-white transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Request chat
            </Button>
          )}
        </aside>
      </div>
    </section>
  );
};

export default ClassroomBanner;
