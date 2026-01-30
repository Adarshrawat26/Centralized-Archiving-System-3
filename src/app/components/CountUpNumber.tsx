import { useEffect, useState } from "react";

interface CountUpNumberProps {
  end: number;
  duration?: number;
  className?: string;
  formatter?: (value: number) => string;
}

export function CountUpNumber({ 
  end, 
  duration = 1000, 
  className = "",
  formatter = (value) => value.toLocaleString()
}: CountUpNumberProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Ease out cubic for smooth deceleration
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (end - startValue) * easeOutCubic);
      
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span className={className}>{formatter(count)}</span>;
}
