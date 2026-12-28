import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getUserProfile } from "@/services/AuthService";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  GraduationCap,
  House,
  Mail,
  Percent,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const ProfileStat = ({
  label,
  value,
  icon: Icon,
  detail,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  detail?: string;
}) => (
  <div className="rounded-2xl border border-[#e7ece8] bg-white p-5 shadow-[0_10px_36px_-28px_rgba(38,72,44,0.35)]">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-[#68736b]">{label}</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-[#26332a]">
          {value}
        </p>
        {detail && <p className="mt-1 text-xs text-[#818a83]">{detail}</p>}
      </div>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eef7ef] text-[#4eab60]">
        <Icon aria-hidden="true" className="size-5" />
      </span>
    </div>
  </div>
);

const ProfilePage = async () => {
  const profile = await getUserProfile();
  if (!profile) {
    redirect("/login");
  }

  const { user } = profile;
  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-white px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 60% at 50% 0%, rgba(98, 195, 119, 0.14), transparent 76%)",
        }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#5a7d65]">ACCOUNT</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#26332a] sm:text-4xl">
              Your profile
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e1e9e2] bg-white px-4 text-sm font-medium text-[#526b57] transition-colors hover:border-[#b8d5be] hover:bg-[#f7faf7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60]"
          >
            <House aria-hidden="true" className="size-4" />
            Home
          </Link>
        </div>

        <section className="flex flex-col gap-6 rounded-3xl border border-[#e4ece5] bg-white p-6 shadow-[0_20px_70px_-48px_rgba(40,70,46,0.3)] sm:flex-row sm:items-center sm:p-8">
          <Avatar className="size-24 shrink-0 border-4 border-[#f1f7f2]">
            <AvatarImage src={user.profileImage} alt={user.name} />
            <AvatarFallback className="bg-[#eaf5ec] text-2xl font-medium text-[#4eab60]">
              {user.name?.charAt(0) ?? "?"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold tracking-tight text-[#26332a] sm:text-3xl">
                {user.name}
              </h2>
              <span className="rounded-full border border-[#dce9de] bg-[#f3f8f4] px-3 py-1 text-xs font-semibold capitalize text-[#4eab60]">
                {user.role}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#68736b]">
              <span className="inline-flex items-center gap-2">
                <Mail aria-hidden="true" className="size-4 text-[#5a7d65]" />
                {user.email}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-medium text-[#5a7d65]">ID</span>
                {user.id}
              </span>
            </div>
          </div>

          <div className="border-t border-[#edf1ed] pt-4 text-sm sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[#818a83]">
              Member since
            </p>
            <p className="mt-1 font-medium text-[#354238]">{memberSince}</p>
          </div>
        </section>

        {user.role === "faculty" && profile.faculty ? (
          <section className="mt-10">
            <div className="mb-5">
              <p className="text-sm font-medium text-[#5a7d65]">
                FACULTY OVERVIEW
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#26332a]">
                Your teaching activity
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <ProfileStat
                label="Classrooms"
                value={profile.faculty.stats.classroomCount}
                icon={BookOpen}
              />
              <ProfileStat
                label="Student enrollments"
                value={profile.faculty.stats.studentCount}
                icon={UsersRound}
              />
              <ProfileStat
                label="Assignments"
                value={profile.faculty.stats.assignmentCount}
                icon={ClipboardList}
              />
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-[#303b33]">
                Classrooms
              </h3>
              {profile.faculty.classrooms.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {profile.faculty.classrooms.map((classroom) => (
                    <article
                      key={classroom._id}
                      className="rounded-2xl border border-[#e7ece8] bg-white p-5 shadow-[0_10px_36px_-28px_rgba(38,72,44,0.35)]"
                    >
                      <p className="inline-flex rounded-full border border-[#e4eee6] bg-[#f7faf7] px-3 py-1 text-xs font-semibold tracking-wide text-[#5a7d65]">
                        {classroom.courseCode}
                      </p>
                      <h4 className="mt-3 text-lg font-semibold text-[#26332a]">
                        {classroom.courseTitle}
                      </h4>
                      <p className="mt-2 flex items-center gap-2 text-sm text-[#68736b]">
                        <CalendarDays
                          aria-hidden="true"
                          className="size-4 text-[#5a7d65]"
                        />
                        {classroom.classDays.join(", ") || "Schedule not set"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-[#68736b]">
                        <Clock3
                          aria-hidden="true"
                          className="size-4 text-[#5a7d65]"
                        />
                        {classroom.startTime} – {classroom.endTime}
                      </p>
                      <div className="mt-4 flex gap-5 border-t border-[#edf1ed] pt-4 text-sm text-[#526b57]">
                        <span>{classroom.studentCount} students</span>
                        <span>{classroom.assignmentCount} assignments</span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-[#dce9de] bg-[#f7faf7] px-5 py-8 text-center text-sm text-[#68736b]">
                  No classrooms yet.
                </p>
              )}
            </div>
          </section>
        ) : user.role === "student" && profile.student ? (
          <section className="mt-10">
            <div className="mb-5">
              <p className="text-sm font-medium text-[#5a7d65]">
                STUDENT OVERVIEW
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#26332a]">
                Your learning activity
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <ProfileStat
                label="Classrooms"
                value={profile.student.stats.classroomCount}
                icon={BookOpen}
              />
              <ProfileStat
                label="Attendance"
                value={`${profile.student.stats.attendance.rate}%`}
                icon={Percent}
                detail={`${profile.student.stats.attendance.present} present · ${profile.student.stats.attendance.late} late · ${profile.student.stats.attendance.absent} absent`}
              />
              <ProfileStat
                label="Assignments pending"
                value={profile.student.stats.assignments.pending}
                icon={ClipboardList}
                detail={`${profile.student.stats.assignments.total} total`}
              />
              <ProfileStat
                label="Assignments submitted"
                value={profile.student.stats.assignments.submitted}
                icon={CheckCircle2}
                detail={`${profile.student.stats.assignments.graded} graded · ${profile.student.stats.assignments.late} late`}
              />
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-[#303b33]">
                Enrolled classrooms
              </h3>
              {profile.student.classrooms.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {profile.student.classrooms.map((classroom) => (
                    <article
                      key={classroom._id}
                      className="rounded-2xl border border-[#e7ece8] bg-white p-5 shadow-[0_10px_36px_-28px_rgba(38,72,44,0.35)]"
                    >
                      <p className="inline-flex rounded-full border border-[#e4eee6] bg-[#f7faf7] px-3 py-1 text-xs font-semibold tracking-wide text-[#5a7d65]">
                        {classroom.courseCode}
                      </p>
                      <h4 className="mt-3 text-lg font-semibold text-[#26332a]">
                        {classroom.courseTitle}
                      </h4>
                      <p className="mt-2 flex items-center gap-2 text-sm text-[#68736b]">
                        <GraduationCap
                          aria-hidden="true"
                          className="size-4 text-[#5a7d65]"
                        />
                        {classroom.faculty?.name ?? "Faculty"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-[#68736b]">
                        <CalendarDays
                          aria-hidden="true"
                          className="size-4 text-[#5a7d65]"
                        />
                        {classroom.classDays.join(", ") || "Schedule not set"}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#edf1ed] pt-4 text-sm text-[#526b57]">
                        <span className="inline-flex items-center gap-2">
                          <Clock3 aria-hidden="true" className="size-4" />
                          {classroom.startTime} – {classroom.endTime}
                        </span>
                        <span>
                          {classroom.attendance.present} present ·{" "}
                          {classroom.attendance.late} late ·{" "}
                          {classroom.attendance.absent} absent
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-[#dce9de] bg-[#f7faf7] px-5 py-8 text-center text-sm text-[#68736b]">
                  No enrolled classrooms yet.
                </p>
              )}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
};

export default ProfilePage;
