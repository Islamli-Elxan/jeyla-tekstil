import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-bronze-600 text-cream-50 hover:bg-espresso-900 active:translate-y-px",
        main:
          "bg-[#BF0D3E] text-white hover:bg-[#8F0A2E] active:translate-y-px",
        outline:
          "border border-espresso-900 bg-transparent text-espresso-900 hover:bg-espresso-900 hover:text-cream-50",
        ghost:
          "bg-transparent text-espresso-900 hover:bg-cream-100",
        link: "bg-transparent text-bronze-600 underline-offset-4 hover:underline p-0 h-auto",
        secondary:
          "bg-cream-100 text-espresso-900 hover:bg-cream-200",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        whatsapp:
          "border border-espresso-900 bg-transparent text-espresso-900 hover:bg-[#25D366] hover:text-white hover:border-[#25D366]",
      },
      size: {
        default: "h-12 px-6 py-3 rounded-full",
        sm: "h-9 px-4 text-xs rounded-full",
        lg: "h-14 px-10 text-base rounded-full",
        icon: "h-10 w-10 rounded-full",
        xl: "h-16 px-12 text-base tracking-widest uppercase rounded-full",
        main:
          "h-auto px-2 py-[5px] text-[10px] sm:px-5 sm:py-[9px] sm:text-[12px] rounded-full font-bold tracking-[0.08em] uppercase",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
