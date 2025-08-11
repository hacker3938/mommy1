
"use client";

import { useState, useEffect, useRef } from "react";
import * as Tone from "tone";
import { OpeningAnimation } from "@/components/mommy/OpeningAnimation";
import { BackgroundHearts } from "@/components/mommy/AnimatedHeart";
import { LoveLetter } from "@/components/mommy/LoveLetter";
import { ObsessionGame } from "@/components/mommy/ObsessionGame";
import { FindMyHeartHunt } from "@/components/mommy/FindMyHeartHunt";
import { FloatingCompliments } from "@/components/mommy/FloatingCompliments";
import { TypingMessage } from "@/components/mommy/TypingMessage";
import { Music, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageJar } from "@/components/mommy/MessageJar";
import { LoveMeter } from "@/components/mommy/LoveMeter";
import { LoveProvider, useLove } from "@/context/LoveContext";
import { VirtualHug } from "@/components/mommy/VirtualHug";
import { StealAKiss } from "@/components/mommy/StealAKiss";
import { PoemBuilder } from "@/components/mommy/PoemBuilder";
import { OpenWhenLetters } from "@/components/mommy/OpenWhenLetters";
import { NameInStars } from "@/components/mommy/NameInStars";
import { TruthOrDare } from "@/components/mommy/TruthOrDare";
import { LoveSoundboard } from "@/components/mommy/LoveSoundboard";
import { WishingFountain } from "@/components/mommy/WishingFountain";

function MainContentInternal() {
  const [isPlaying, setIsPlaying] = useState(false);
  const player = useRef<Tone.Player | null>(null);
  const { lovePoints } = useLove();

  useEffect(() => {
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
        if (player.current.loaded) {
          player.current.start();
        }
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
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <NameInStars />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <LoveLetter />
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <ObsessionGame />
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <PoemBuilder />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
            <MessageJar />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
            <OpenWhenLetters />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
            <TruthOrDare />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '1.6s' }}>
            <LoveSoundboard />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '1.8s' }}>
            <WishingFountain />
          </div>
          
          <div className="animate-fade-in-up" style={{ animationDelay: '2.0s' }}>
            <LoveMeter />
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
            <VirtualHug />
          </div>
        </main>
        
        <FindMyHeartHunt />
        <FloatingCompliments />
        <TypingMessage />
        <StealAKiss />
        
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

function MainContent() {
  return (
    <LoveProvider>
      <MainContentInternal />
    </LoveProvider>
  )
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
