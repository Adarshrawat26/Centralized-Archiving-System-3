import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#E85D31] text-white hover:bg-[#D14D21] hover:shadow-[0_4px_6px_-1px_rgba(232,93,49,0.3)] disabled:bg-gray-400 disabled:text-white focus-visible:ring-[rgba(232,93,49,0.2)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
        destructive: "bg-[#ef4444] text-white hover:bg-[#dc2626] hover:shadow-[0_4px_6px_-1px_rgba(239,68,68,0.3)] focus-visible:ring-[rgba(232,93,49,0.2)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
        outline: "border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:border-[#E85D31] hover:text-[#E85D31] hover:shadow-[0_2px_4px_0_rgba(0,0,0,0.04)] focus-visible:ring-[rgba(232,93,49,0.2)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
        ghost: "hover:bg-[rgba(232,93,49,0.05)] hover:text-[#E85D31] text-gray-900 focus-visible:ring-[rgba(232,93,49,0.2)] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
        link: "text-[#E85D31] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 rounded px-4",
        sm: "h-8 rounded px-3 text-sm",
        lg: "h-12 rounded px-6 text-base",
        icon: "size-10 rounded",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean;
    }
>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button, buttonVariants };