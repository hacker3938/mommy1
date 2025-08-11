
"use client";

import { useState, useEffect } from "react";
import { OpeningAnimation } from "@/components/mommy/OpeningAnimation";
import { BackgroundHearts } from "@/components/mommy/AnimatedHeart";
import { NightModeToggle } from "@/components/mommy/NightModeToggle";
import { LoveLetter } from "@/components/mommy/LoveLetter";
import { Countdowns } from "@/components/mommy/Countdowns";
import { ObsessionGame } from "@/components/mommy/ObsessionGame";
import { SecretHeart } from "@/components/mommy/SecretHeart";
import { FloatingCompliments } from "@/components/mommy/FloatingCompliments";
import { TypingMessage } from "@/components/mommy/TypingMessage";

function MainContent() {
  return (
    <div className="relative min-h-screen bg-soft-gradient transition-colors duration-500">
      <BackgroundHearts />
      <div className="relative z-10 mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <NightModeToggle />

        <header className="my-12 text-center">
          <h1 className="animate-fade-in text-5xl font-bold text-primary drop-shadow-lg md:text-7xl">
            Eternal Devotion
          </h1>
        </header>

        <main className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Countdowns />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <LoveLetter />
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <ObsessionGame />
          </div>
        </main>
        
        <SecretHeart />
        <FloatingCompliments />
        <TypingMessage />
      </div>
    </div>
  );
}

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [showMain, setShowMain] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleEnter = () => {
    setShowMain(true);
  };

  if (!isClient) {
    // Render a static loader or nothing to prevent hydration mismatch
    return <div className="fixed inset-0 bg-background"></div>;
  }

  return (
    <>
      {showMain ? <MainContent /> : <OpeningAnimation onEnter={handleEnter} />}
    </>
  );
}
