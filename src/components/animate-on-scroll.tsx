"use client";

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface AnimateOnScrollProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  animationClassName: string;
  delay?: number;
  threshold?: number;
}

export function AnimateOnScroll({
  children,
  className,
  animationClassName,
  delay = 0,
  threshold = 0.1,
  ...props
}: AnimateOnScrollProps) {

  return (
    <div
      className={cn("opacity-100", className)}
      style={{ animationDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
}
