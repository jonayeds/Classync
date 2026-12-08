import {
  BookOpen,
  CircleHelp,
  Home,
  Info,
  Mail,
  Menu,
  Plus,
  PlusCircle,
} from "lucide-react";
import Link from "next/link";
import type { MouseEvent } from "react";
import { IUser } from "@/types/user";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";

const MobileNavigation = ({
  path,
  user,
  isFaqActive,
  onFaqClick,
  onHomeClick,
}: {
  path: string;
  user: IUser | null;
  isFaqActive: boolean;
  onFaqClick: (event: MouseEvent<HTMLAnchorElement>) => void;
  onHomeClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) => {
  const classHref =
    user?.role === "student" ? "/join-classroom" : "/create-classroom";
  const links = [
    {
      href: "/",
      label: "Home",
      icon: Home,
      active: path === "/" && !isFaqActive,
    },
    {
      href: user ? "/my-classes" : "/about",
      label: user ? "My Classes" : "About",
      icon: user ? BookOpen : Info,
      active: user ? path.startsWith("/my-classes") : path.startsWith("/about"),
    },
    {
      href: user ? classHref : "/how-to",
      label: user
        ? user.role === "student"
          ? "Join Class"
          : "Create Class"
        : "How to",
      icon: user
        ? user.role === "student"
          ? Plus
          : PlusCircle
        : Mail,
      active: user
        ? path === classHref || (user.role !== "student" && path === "/how-to")
        : path === "/how-to",
    },
    {
      href: "/#faq",
      label: "FAQs",
      icon: CircleHelp,
      active: path === "/" && isFaqActive,
    },
  ];

  return (
    <Drawer direction="left">
      <DrawerTrigger
        aria-label="Open navigation menu"
        className="flex size-10 items-center justify-center rounded-full text-[#344238] transition-colors hover:bg-[#f2f8f3] hover:text-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62C377]"
      >
        <Menu className="size-5" />
      </DrawerTrigger>
      <DrawerContent className="w-[82vw] gap-4 border-[#e5ebe5] bg-white px-5 sm:w-[60vw] sm:px-8">
        <DrawerHeader className="pb-2">
          <DrawerTitle className="flex justify-center">
            <Link
              href="/"
              className="logo flex items-end gap-1 text-2xl"
            >
              Classync
              <span className="relative bottom-1 size-2.5 rounded-full bg-[#62C377]" />
            </Link>
          </DrawerTitle>
          <DrawerDescription className="text-center text-[#7a857c]">
            Keep every class in sync.
          </DrawerDescription>
        </DrawerHeader>
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
          {links.map(({ href, label, icon: Icon, active }) => (
            <Link
              key={label}
              href={href}
              aria-current={
                active ? (href === "/#faq" ? "location" : "page") : undefined
              }
              onClick={
                href === "/#faq"
                  ? onFaqClick
                  : href === "/"
                    ? onHomeClick
                    : undefined
              }
              className={`flex min-h-12 items-center gap-3 rounded-xl border-l-2 px-4 text-sm font-medium transition-colors ${
                active
                  ? "border-[#62C377] bg-[#f1f8f2] text-[#355b3b]"
                  : "border-transparent text-[#59665b] hover:bg-[#f7faf7] hover:text-[#4eab60]"
              }`}
            >
              <Icon className="size-[18px]" />
              {label}
            </Link>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  );
};

export default MobileNavigation;
