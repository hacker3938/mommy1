
"use client";

import { generateCompliment } from "@/ai/flows/floating-compliments";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function TypingMessage() {
  const [message, setMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const showMessage = async () => {
        try {
            setIsTyping(true);
            const newMessage = await generateCompliment();
            setMessage(newMessage);
            setIsVisible(true);
            
            setTimeout(() => setIsTyping(false), 2000); // Duration of typing animation

            setTimeout(() => {
                setIsVisible(false);
            }, 8000); // 2s typing, 6s visible
        } catch (error) {
            console.error("Failed to generate typing message:", error);
            setIsTyping(false);
            setIsVisible(false);
        }
    };
    
    const randomInterval = () => {
        const delay = Math.random() * 20000 + 15000; // 15-35 seconds
        const timeoutId = setTimeout(() => {
            showMessage();
            randomInterval();
        }, delay);
        return () => clearTimeout(timeoutId);
    };

    // Show first message after a delay
    const initialTimeout = setTimeout(showMessage, 10000);
    const clearRandomInterval = randomInterval();
    
    return () => {
        clearTimeout(initialTimeout);
        clearRandomInterval();
    };

  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-24 right-5 z-50 animate-fade-in-up">
        <div className="bg-card shadow-lg rounded-lg p-3 max-w-[250px] border">
            <p className="font-body italic text-muted-foreground text-xs mb-1">
              {isTyping ? "typing..." : "just now"}
            </p>
            <div className={cn("overflow-hidden whitespace-nowrap", isTyping && "border-r-2 border-primary animate-typing")}>
              <p className="font-body text-card-foreground text-sm">
                  {message}
              </p>
            </div>
        </div>
    </div>
  );
}
