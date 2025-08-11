
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function NightModeToggle() {
  const [isDarkMode, setIsDarkMode] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark") || 
                   (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDarkMode(isDark);
    if(isDark) document.documentElement.classList.add("dark");
  }, []);
  
  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setIsDarkMode(!isDarkMode);
  };

  if (isDarkMode === undefined) {
    return <div className="absolute top-4 right-4 h-10 w-10" />;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="absolute top-4 right-4 z-50 rounded-full text-accent"
      aria-label="Toggle theme"
    >
      {isDarkMode ? (
        <Sun className="h-6 w-6 transition-transform duration-500 rotate-0 scale-100" />
      ) : (
        <Moon className="h-6 w-6 transition-transform duration-500 rotate-90 scale-0" />
      )}
      <Sun className="absolute h-6 w-6 transition-transform duration-500 rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-6 w-6 transition-transform duration-500 rotate-90 scale-0 dark:rotate-0 dark:scale-100" />

    </Button>
  );
}
