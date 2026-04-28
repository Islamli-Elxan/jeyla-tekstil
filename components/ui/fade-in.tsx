"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type FadeInProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 0..1 arası — ne kadar görününce tetiklensin */
  threshold?: number;
  /** Default: "0px 0px -10% 0px" */
  rootMargin?: string;
  /** Default: true */
  once?: boolean;
};

export function FadeIn({
  className,
  children,
  threshold = 0.14,
  rootMargin = "0px 0px -10% 0px",
  once = true,
  ...props
}: FadeInProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visible && once) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [once, rootMargin, threshold, visible]);

  return (
    <div
      ref={ref}
      className={cn("fade-in-widget", visible && "is-visible", className)}
      {...props}
    >
      {children}
    </div>
  );
}

