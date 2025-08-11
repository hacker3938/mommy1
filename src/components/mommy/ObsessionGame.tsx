
"use client";

import { useEffect, useState, useRef } from "react";
import * as Tone from "tone";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const reasons = [
  "Because you make me want to be better without ever asking, Mommy.",
  "Because your voice could calm a storm… and start one.",
  "Because I love how you make me yours with just a look.",
  "Because you call me baby like you own me… and you do.",
  "Your smile is my favorite thing.",
  "The way you laugh makes me melt.",
  "You're the strongest person I know.",
  "I love our late-night talks.",
  "You always know how to make me feel better.",
  "You're my safe space.",
  "You challenge me to grow.",
  "Your passion is contagious.",
  "I love how your eyes sparkle.",
  "You have the kindest heart.",
  "I'm addicted to your touch.",
  "You make ordinary moments extraordinary.",
  "You're my biggest supporter.",
  "I love making you happy.",
  "You're beautiful inside and out.",
  "You're my dream come true.",
  "Every day with you is a gift.",
  "I love your silly side.",
  "You're my best friend.",
  "I'm completely yours.",
  "You are my everything.",
];

type HeartState = {
  id: number;
  clicked: boolean;
  top: string;
  left: string;
  delay: string;
};

export function ObsessionGame() {
  const [hearts, setHearts] = useState<HeartState[]>([]);
  const [allClicked, setAllClicked] = useState(false);
  const player = useRef<Tone.Player | null>(null);

  useEffect(() => {
    player.current = new Tone.Player("/audio/kiss.mp3").toDestination();
    return () => player.current?.dispose();
  }, []);

  useEffect(() => {
    const initialHearts = reasons.map((_, i) => ({
      id: i,
      clicked: false,
      top: `${Math.random() * 85 + 5}%`,
      left: `${Math.random() * 90 + 5}%`,
      delay: `${Math.random() * 0.5}s`
    }));
    setHearts(initialHearts);
  }, []);

  const handleClick = async (id: number) => {
    const heart = hearts.find(h => h.id === id);
    if (!heart || heart.clicked) return;
    
    await Tone.start();
    player.current?.start();

    const newHearts = hearts.map((h) =>
      h.id === id ? { ...h, clicked: true } : h
    );
    setHearts(newHearts);

    if (newHearts.every((h) => h.clicked)) {
      setTimeout(() => setAllClicked(true), 500);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">
          Reasons I’m Obsessed With You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider delayDuration={100}>
          <div className="relative h-[500px] w-full max-w-4xl mx-auto p-4 overflow-hidden">
            {hearts.map((heart, i) => (
              <Tooltip key={heart.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => handleClick(heart.id)}
                    className={cn(
                      "absolute transition-all duration-500 animate-fade-in",
                      heart.clicked ? "opacity-0 scale-0 pointer-events-none" : "opacity-100 scale-100"
                    )}
                    style={{ top: heart.top, left: heart.left, animationDelay: heart.delay }}
                    aria-label="Clickable heart"
                  >
                    <Heart className="w-10 h-10 text-primary/80 fill-primary/60 hover:scale-125 hover:fill-primary transition-transform duration-200" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-body">{reasons[i]}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>

      <AlertDialog open={allClicked} onOpenChange={setAllClicked}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You found them all!</AlertDialogTitle>
            <AlertDialogDescription className="font-body text-lg text-foreground/80">
              Now you know, Mommy… you’re my favorite weakness ❤️
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setAllClicked(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
