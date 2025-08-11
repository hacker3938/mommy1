
"use client";

import { generateCompliment } from "@/ai/flows/floating-compliments";
import { useEffect, useState, useMemo } from "react";

export function FloatingCompliments() {
  const [compliment, setCompliment] = useState<string | null>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const fetchCompliment = async () => {
      try {
        const newCompliment = await generateCompliment();
        setCompliment(newCompliment);
        setKey(prev => prev + 1); // Reset animation
      } catch (error) {
        console.error("Failed to generate compliment:", error);
      }
    };

    const timer = setTimeout(fetchCompliment, 2000); // initial compliment after a delay
    const interval = setInterval(fetchCompliment, 30000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    }
  }, []);

  const style = useMemo(() => {
    return {
      top: `${Math.random() * 80 + 10}%`, // 10% to 90% vertical
      animationDuration: `${Math.random() * 5 + 10}s`, // 10-15s
    };
  }, [key]);

  if (!compliment) return null;

  return (
    <div key={key} style={style} className="pointer-events-none fixed z-30 animate-float-across">
      <p className="whitespace-nowrap text-xl text-primary/80 drop-shadow-lg dark:text-primary/70">
        {compliment}
      </p>
    </div>
  );
}
