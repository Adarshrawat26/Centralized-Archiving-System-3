import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/app/components/ui/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-2 py-0.5 text-xs font-normal transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded cursor-default",
  {
    variants: {
      variant: {
        default: "border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-400 hover:bg-gray-100",
        approved: "border-[#E85D31] bg-[#E85D31] text-white hover:bg-[#D14D21]",
        pending: "border-gray-400 bg-white text-gray-700 hover:border-gray-500 hover:bg-gray-50",
        rejected: "border-gray-900 bg-gray-100 text-gray-900 hover:bg-gray-200",
        draft: "border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50",
        archived: "border-gray-400 bg-gray-200 text-gray-700 hover:bg-gray-300",
        active: "border-[#E85D31] bg-white text-[#E85D31] hover:bg-[rgba(232,93,49,0.05)]",
        outline: "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50",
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