import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center px-3 py-1 text-[10px] font-medium tracking-[0.2em] uppercase",
  {
    variants: {
      variant: {
        default: "bg-espresso-900 text-cream-50",
        outline: "border border-espresso-900 text-espresso-900",
        accent: "bg-gold-accent text-cream-50",
        muted: "bg-cream-100 text-taupe-500",
        sale: "bg-bronze-600 text-cream-50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
