"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const MOTION_VIEWPORT = { once: true, amount: 0.18, margin: "0px 0px -80px 0px" };

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className,
  lineClassName = "w-56",
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
  lineClassName?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      className={cn("relative z-10 flex flex-col", align === "center" ? "items-center text-center" : "items-start", className)}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className={cn("text-red-900 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-widest leading-tight", align === "left" && "text-left")}>{title}</h2>
      <m.div
        className={cn("mt-2 h-0 outline outline-2 outline-offset-[-1px] outline-orange-700", lineClassName)}
        initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: align === "center" ? "center" : "left" }}
      />
      {subtitle ? <div className="mt-4 text-orange-700 text-base font-semibold font-bebas-neue tracking-wide">{subtitle}</div> : null}
    </m.div>
  );
}
