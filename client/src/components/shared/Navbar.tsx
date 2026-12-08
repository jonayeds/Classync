"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  User2,
} from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { useUser } from "@/context/UserContext";
import { logoutUser } from "@/services/AuthService";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Skeleton } from "../ui/skeleton";
import MobileNavigation from "./MobileNavigation";

const Navbar = () => {
  const path = usePathname();
  const { user, isLoading, setUser } = useUser();
  const router = useRouter();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isFaqActive, setIsFaqActive] = useState(false);

  useEffect(() => {
    if (path !== "/") {
      setIsFaqActive(false);
      return;
    }

    const faqSection = document.getElementById("faq");
    if (!faqSection) {
      setIsFaqActive(false);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsFaqActive(entry.isIntersecting);
    });

    observer.observe(faqSection);
    return () => observer.disconnect();
  }, [path]);

  const handleFaqClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (path !== "/") return;

    event.preventDefault();
    document.getElementById("faq")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (path !== "/") return;

    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const classHref =
    user?.role === "student" ? "/join-classroom" : "/create-classroom";
  const navLinks = [
    { href: "/", label: "HOME", active: path === "/" && !isFaqActive },
    {
      href: user ? "/my-classes" : "/about",
      label: user ? "MY CLASSES" : "ABOUT",
      active: user ? path.startsWith("/my-classes") : path.startsWith("/about"),
    },
    {
      href: user ? classHref : "/how-to",
      label: user
        ? user.role === "student"
          ? "JOIN CLASS"
          : "CREATE CLASS"
        : "HOW TO",
      active: user
        ? path === classHref || path === "/how-to"
        : path === "/how-to",
    },
    {
      href: "/#faq",
      label: "FAQ",
      active: path === "/" && isFaqActive,
    },
  ];

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
    router.push("/");
  };

  if (isLoading) {
    return (
      <header className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto grid h-[66px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-[#edf0ec] bg-white px-4 shadow-[0_8px_30px_rgba(27,48,30,0.04)] sm:px-7">
          <Skeleton className="hidden h-4 w-48 rounded-full lg:block" />
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="h-9 w-24 justify-self-end rounded-full" />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-white/75 px-3 pt-3 backdrop-blur-md sm:px-5 sm:pt-4">
      <div className="mx-auto grid h-[66px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-[#edf0ec] bg-white/95 px-3 shadow-[0_8px_30px_rgba(27,48,30,0.04)] backdrop-blur sm:px-7">
        <div className="flex min-w-0 items-center">
          <div className="lg:hidden">
            <MobileNavigation
              path={path}
              user={user}
              isFaqActive={path === "/" && isFaqActive}
              onFaqClick={handleFaqClick}
              onHomeClick={handleHomeClick}
            />
          </div>
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={
                  item.active
                    ? item.href === "/#faq"
                      ? "location"
                      : "page"
                    : undefined
                }
                onClick={
                  item.href === "/#faq"
                    ? handleFaqClick
                    : item.href === "/"
                      ? handleHomeClick
                      : undefined
                }
                className={`group relative whitespace-nowrap py-2 text-[10px] font-medium tracking-[0.14em] transition-colors duration-200 xl:text-sm ${
                  item.active
                    ? "text-[#293b2d]"
                    : "text-[#788078] hover:text-[#293b2d]"
                }`}
              >
                {item.label}
                {item.active ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#62C377]"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                ) : (
                  <span className="absolute inset-x-0 -bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-[#62C377] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          href="/"
          aria-label="Classync home"
          className="group flex size-10 items-center justify-center justify-self-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#62C377]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="size-9 transition-transform duration-500 group-hover:rotate-12"
          >
            <circle cx="18" cy="5" r="1.8" fill="#62C377" />
            <circle cx="27.2" cy="8.8" r="1.8" fill="#62C377" />
            <circle cx="31" cy="18" r="1.8" fill="#62C377" />
            <circle cx="27.2" cy="27.2" r="1.8" fill="#62C377" />
            <circle cx="18" cy="31" r="1.8" fill="#62C377" />
            <circle cx="8.8" cy="27.2" r="1.8" fill="#62C377" />
            <circle cx="5" cy="18" r="1.8" fill="#62C377" />
            <circle cx="8.8" cy="8.8" r="1.8" fill="#62C377" />
          </svg>
        </Link>

        <div className="flex items-center justify-self-end gap-3 sm:gap-5">
          {user ? (
            <DropdownMenu
              open={isAccountMenuOpen}
              onOpenChange={setIsAccountMenuOpen}
            >
              <DropdownMenuTrigger
                aria-label="Open account menu"
                className="group flex cursor-pointer items-center gap-2 rounded-full outline-none ring-offset-2 transition-shadow hover:ring-2 hover:ring-[#b9dbbf] focus-visible:ring-2 focus-visible:ring-[#62C377]"
              >
                <Avatar className="size-10 border border-[#dce9de]">
                  <AvatarImage src={user.profileImage} />
                  <AvatarFallback className="bg-[#eef7ef] text-sm font-medium text-[#426c49]">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <motion.span
                  animate={{ rotate: isAccountMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="hidden text-[#6d796f] sm:flex"
                >
                  <ChevronDown aria-hidden="true" className="size-4" />
                </motion.span>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={12}
                className="w-[min(20rem,calc(100vw-2rem))] origin-top-right rounded-[22px] border border-[#e5ebe5] bg-white p-2 shadow-[0_20px_60px_-24px_rgba(38,67,43,0.28)] data-[state=open]:duration-200 data-[state=closed]:duration-150"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-3 rounded-[16px] bg-[#f4f8f4] p-3">
                    <Avatar className="size-11 border border-white shadow-sm">
                      <AvatarImage src={user.profileImage} />
                      <AvatarFallback className="bg-[#e2f0e4] font-semibold text-[#426c49]">
                        {user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#26332a]">
                        {user.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#778279]">
                        {user.email}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#dce9de] bg-white px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#527258]">
                      {user.role}
                    </span>
                  </div>

                  <div className="mt-2 space-y-1">
                    <DropdownMenuItem
                      asChild
                      className="group cursor-pointer rounded-xl px-2 py-2.5 focus:bg-[#f4f8f4]"
                    >
                      <Link
                        href="/profile"
                        className="flex w-full items-center gap-3"
                      >
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[#eef6ef] text-[#527c58] transition-colors group-hover:bg-[#e2f0e4]">
                          <User2 aria-hidden="true" className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[#334238]">
                            Profile
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#839087]">
                            Personal details and settings
                          </span>
                        </span>
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 text-[#a1aaa2] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      asChild
                      className="group cursor-pointer rounded-xl px-2 py-2.5 focus:bg-[#f4f8f4]"
                    >
                      <Link
                        href={`/${user.role}/dashboard/my-routine`}
                        className="flex w-full items-center gap-3"
                      >
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[#eef6ef] text-[#527c58] transition-colors group-hover:bg-[#e2f0e4]">
                          <LayoutDashboard
                            aria-hidden="true"
                            className="size-4"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[#334238]">
                            Dashboard
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#839087]">
                            Your classes and routine
                          </span>
                        </span>
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 text-[#a1aaa2] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </DropdownMenuItem>
                  </div>

                  <div className="my-2 h-px bg-[#edf1ed]" />
                  <DropdownMenuItem
                    onSelect={handleLogout}
                    className="group cursor-pointer rounded-xl px-3 py-2.5 text-[#8a5757] focus:bg-[#fbf4f3] focus:text-[#8a5757]"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-[#fbf1f0] text-[#a75f59] transition-colors group-hover:bg-[#f5e5e3]">
                      <LogOut aria-hidden="true" className="size-4" />
                    </span>
                    <span className="text-sm font-medium">Log out</span>
                  </DropdownMenuItem>
                </motion.div>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-[10px] font-medium tracking-[0.12em] text-[#59665b] transition-colors hover:text-[#4eab60] sm:inline-flex"
              >
                LOG IN
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-9 items-center justify-center rounded-full bg-[#62C377] px-3 text-[9px] font-semibold tracking-[0.1em] text-white transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60] sm:px-5 sm:text-[10px]"
              >
                GET STARTED
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
