
"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

type AnimatedHeartProps = {
  className?: string;
};

export function AnimatedHeart({ className }: AnimatedHeartProps) {
  const style = useMemo(() => {
    const size = Math.random() * 2 + 1; // 1rem to 3rem
    const duration = Math.random() * 5 + 8; // 8s to 13s
    const delay = Math.random() * 5; // 0s to 5s
    const left = Math.random() * 100;
    return {
      width: `${size}rem`,
      height: `${size}rem`,
      left: `${left}%`,
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
    };
  }, []);

  return (
    <Heart
      style={style}
      className={cn(
        "absolute -top-12 text-primary fill-primary/50 animate-float opacity-0",
        "animate-fade-in",
        className
      )}
    />
  );
}

export function BackgroundHearts() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden opacity-50 dark:opacity-30">
            {Array.from({ length: 20 }).map((_, i) => (
                <AnimatedHeart key={i} />
            ))}
        </div>
    )
}
