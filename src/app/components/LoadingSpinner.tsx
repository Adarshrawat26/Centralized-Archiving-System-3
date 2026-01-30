import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  variant?: "spinner" | "dots" | "shimmer";
}

export function LoadingSpinner({ 
  message = "Loading...", 
  size = "md",
  variant = "spinner" 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8"
  };

  if (variant === "dots") {
    return (
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-[bounce_1s_ease-in-out_infinite]" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-[bounce_1s_ease-in-out_infinite]" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-[bounce_1s_ease-in-out_infinite]" style={{ animationDelay: '300ms' }} />
        </div>
        {message && (
          <p className="text-sm text-gray-500 animate-pulse">{message}</p>
        )}
      </div>
    );
  }

  if (variant === "shimmer") {
    return (
      <div className="w-full space-y-3">
        <div className="h-2 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full animate-[shimmer_2s_ease-in-out_infinite] bg-[length:200%_100%]" />
        {message && (
          <p className="text-sm text-gray-500 text-center animate-pulse">{message}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-gray-400`} />
      {message && (
        <p className="text-sm text-gray-500">{message}</p>
      )}
    </div>
  );
}

export function LoadingOverlay({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg">
      <LoadingSpinner message={message} />
    </div>
  );
}
