
"use client";

import { useState, useRef, useEffect } from "react";
import * as Tone from "tone";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useLove } from "@/context/LoveContext";

const pages = [
  "You know you’re trouble, right? The kind of trouble I want every single day, Mommy…",
  "I don’t just love you… I feel you in my heartbeat, in my late-night thoughts, in my quiet moments.",
  "Every time I see you, it’s like the first time all over again… butterflies and all.",
  "I was just thinking about your smile... and now I can't stop smiling myself.",
  "You're my favorite notification.",
  "Now stop smiling at the screen, Mommy… I know you are 😈",
  "The end... for now 😘"
];

export function LoveLetter() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();

  useEffect(() => {
    player.current = new Tone.Player({
      url: "/audio/pop.mp3",
      onload: () => console.log("Pop sound loaded."),
    }).toDestination();
    
    return () => player.current?.dispose();
  }, []);

  const revealNextPage = async () => {
    if (currentPage < pages.length - 1 && !isAnimating) {
        setIsAnimating(true);
        if (player.current?.loaded) {
            await Tone.start();
            player.current?.start();
        }
        
        setTimeout(() => {
            setCurrentPage((p) => p + 1);
            addLove(2); // Add love points for revealing a page
            setIsAnimating(false);
        }, 300);
    }
  };

  return (
    <Card className={`flex flex-col justify-between bg-card/70 backdrop-blur-sm h-full ${isAnimating ? 'animate-heart-pop' : ''}`}>
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">A Love Letter For You</CardTitle>
      </CardHeader>
      <CardContent className="p-6 text-center">
        <p className="text-2xl font-body leading-relaxed text-balance text-card-foreground">
          {pages[currentPage]}
        </p>
      </CardContent>
      {currentPage < pages.length - 1 && (
        <CardFooter className="justify-center">
          <Button onClick={revealNextPage} disabled={isAnimating}>
            <Heart className="mr-2 h-4 w-4" /> Tap to Reveal
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
