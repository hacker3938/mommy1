
"use client";

import { useState, useEffect, useRef } from "react";
import * as Tone from "tone";
import { OpeningAnimation } from "@/components/mommy/OpeningAnimation";
import { BackgroundHearts } from "@/components/mommy/AnimatedHeart";
import { LoveLetter } from "@/components/mommy/LoveLetter";
import { ObsessionGame } from "@/components/mommy/ObsessionGame";
import { SecretHeart } from "@/components/mommy/SecretHeart";
import { FloatingCompliments } from "@/components/mommy/FloatingCompliments";
import { TypingMessage } from "@/components/mommy/TypingMessage";
import { Music, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpinTheHeart } from "@/components/mommy/SpinTheHeart";
import { MessageJar } from "@/components/mommy/MessageJar";
import { LoveMeter } from "@/components/mommy/LoveMeter";

function MainContent() {
  const [isPlaying, setIsPlaying] = useState(false);
  const player = useRef<Tone.Player | null>(null);

  useEffect(() => {
    // Autoplay when component mounts
    const playMusic = async () => {
      await Tone.start();
      if (player.current?.loaded && player.current?.state !== 'started') {
        player.current?.start();
        setIsPlaying(true);
      }
    };
    
    player.current = new Tone.Player({
      url: "/audio/background-music.mp3",
      loop: true,
      volume: -10,
      onload: () => {
        playMusic();
      }
    }).toDestination();
    

    return () => {
      player.current?.dispose();
    };
  }, []);

  const toggleMusic = () => {
    if (player.current) {
      if (isPlaying) {
        player.current.stop();
      } else {
        player.current.start();
      }
      setIsPlaying(!isPlaying);
    }
  };


  return (
    <div className="relative min-h-screen bg-soft-gradient transition-colors duration-500">
      <BackgroundHearts />
      <div className="relative z-10 mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">

        <header className="my-12 flex items-center justify-center">
          <h1 className="animate-fade-in text-5xl font-bold text-primary drop-shadow-lg md:text-7xl">
            Eternal Devotion
          </h1>
        </header>

        <main className="flex flex-col gap-16">
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <LoveLetter />
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <ObsessionGame />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
              <SpinTheHeart />
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
              <MessageJar />
            </div>
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '1.6s' }}>
            <LoveMeter />
          </div>
        </main>
        
        <SecretHeart />
        <FloatingCompliments />
        <TypingMessage />
        
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleMusic}
            className="fixed bottom-5 right-5 z-20 h-14 w-14 rounded-full"
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? <Music className="h-8 w-8 text-primary/80" /> : <VolumeX className="h-8 w-8 text-primary/80" />}
          </Button>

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
