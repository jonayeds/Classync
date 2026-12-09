"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

type LoadingSpinnerProps = {
  className?: string;
  loaderClassName?: string;
  label?: string;
  showLabel?: boolean;
};

const LoadingSpinner = ({
  className,
  loaderClassName,
  label = "Loading",
  showLabel = false,
}: LoadingSpinnerProps) => {
  const prefersReducedMotion = useReducedMotion();
  const openPage =
    "M24 14 C28.5 10.5 35.4 10 42 11 L42 34.5 C35.2 33.5 28.7 34 24 38 Z";
  const turningPage =
    "M24 14 C27 15.5 29 18.5 30 22 L30 37.5 C27.5 36.7 25.5 36.8 24 38 Z";
  const openTextLines =
    "M27 18 C30.1 16.7 34 16.3 38 16.8 M27 23 C30.1 21.7 34 21.3 38 21.8";
  const turningTextLines =
    "M26 18.5 C27 18 28 18 29 18.2 M26 23.5 C27 23 28 23 29 23.2";
  const turnProgress = useMotionValue(0);
  const pagePath = useTransform(
    turnProgress,
    [0, 0.48, 1],
    [openPage, turningPage, openPage],
  );
  const textPath = useTransform(
    turnProgress,
    [0, 0.48, 1],
    [openTextLines, turningTextLines, openTextLines],
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      turnProgress.set(0);
      return;
    }

    const controls = animate(turnProgress, [0, 0.48, 1], {
      duration: 1.8,
      times: [0, 0.48, 1],
      repeat: Infinity,
      ease: "easeInOut",
    });

    return () => controls.stop();
  }, [prefersReducedMotion, turnProgress]);

  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "flex min-h-[calc(100vh-96px)] items-center justify-center",
        showLabel && "flex-col gap-3",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        className={cn("size-10 shrink-0 text-[#4eab60]", loaderClassName)}
      >
        <path
          d="M24 14 C19.8 10.5 13.2 10.1 6 11.3 L6 34.5 C13.2 33.4 19.8 34.2 24 38 Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <motion.path
          d={prefersReducedMotion ? openPage : pagePath}
          fill="currentColor"
          fillOpacity="0.1"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 14 V38 M11 17 C14.5 16.4 18.2 16.7 21 18 M11 22 C14.5 21.4 18.2 21.7 21 23"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d={prefersReducedMotion ? openTextLines : textPath}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={showLabel ? "text-sm text-[#68736b]" : "sr-only"}>
        {label}
      </span>
    </div>
  );
};

export default LoadingSpinner;
