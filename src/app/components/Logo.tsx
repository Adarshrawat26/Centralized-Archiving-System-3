import { cn } from "@/app/components/ui/utils";
import imgMBRLLogo from "../../assets/e1628443e5f99dd16a1bbea8a08a47511a2969d0.png";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className }: LogoProps) {
  const sizeClasses = {
    sm: "h-8",
    md: "h-12",
    lg: "h-20",
  };

  return (
    <div className={cn("relative flex items-center", sizeClasses[size], className)}>
      <img 
        alt="Mohammed Bin Rashid Library" 
        className="h-full w-auto object-contain"
        src={imgMBRLLogo} 
      />
    </div>
  );
}