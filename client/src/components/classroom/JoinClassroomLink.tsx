"use client";
import { useUser } from "@/context/UserContext";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

const JoinClassroomLink = () => {
  const user = useUser();

  return user?.user?.role === "student" ? (
    <Link
      href="/join-classroom"
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#63c377] px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.2)] transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
    >
      <Plus aria-hidden="true" className="size-4" />
      Join a class
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  ) : user?.user?.role === "faculty" ? (
    <Link
      href="/create-classroom"
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#63c377] px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.2)] transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
    >
      <Plus aria-hidden="true" className="size-4" />
      Create a class
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  ) : null;
};

export default JoinClassroomLink;
