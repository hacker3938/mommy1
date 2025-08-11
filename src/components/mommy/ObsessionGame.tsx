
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
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLove } from "@/context/LoveContext";

const reasons = [
  "Because your smile is addictive, Mommy.",
  "Because your laugh is my favorite sound.",
  "Because you call me baby like you own me… and you do.",
  "Because your hugs feel like home.",
  "Because you make me weak and strong at the same time.",
  "Because your eyes tell me things words never could.",
  "Because you’re the only one I want to annoy forever.",
  "Because you’re my peace and my chaos.",
  "Because you make me want to be better without even trying.",
  "Because your voice is my safe place.",
  "Because your touch rewires my brain.",
  "Because I love the way you look at me like I’m yours.",
  "Because you make the world feel softer.",
  "Because you’re the best part of my day.",
  "Because you’re beautiful without even trying.",
  "Because you make my heart race and slow down all at once.",
  "Because you turn ordinary moments into magic.",
  "Because you’re dangerously good for me.",
  "Because you make my silly side come alive.",
  "Because I love every version of you.",
  "Because you’re the best kind of trouble.",
  "Because your kisses ruin me for anyone else.",
  "Because you make me want to dream bigger.",
  "Because your happiness is my happiness.",
  "Because you make me believe in forever.",
  "Because you’re my favorite distraction.",
  "Because I’m addicted to your presence.",
  "Because you know how to drive me crazy.",
  "Because you’ve made my heart your permanent home.",
  "Because I wouldn’t want to love anyone else.",
];

type HeartState = {
  id: number;
  clicked: boolean;
  style: React.CSSProperties;
};

export function ObsessionGame() {
  const [hearts, setHearts] = useState<HeartState[]>([]);
  const [allClicked, setAllClicked] = useState(false);
  const [revealedReason, setRevealedReason] = useState<string | null>(null);
  const [lastClickedId, setLastClickedId] = useState<number | null>(null);
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();

  useEffect(() => {
    player.current = new Tone.Player({
        url: "/audio/kiss.mp3",
        onload: () => console.log("Kiss sound loaded"),
    }).toDestination();
    return () => player.current?.dispose();
  }, []);

  useEffect(() => {
    const initialHearts = reasons.map((_, i) => ({
      id: i,
      clicked: false,
      style: {
        top: `${Math.random() * 85 + 5}%`,
        left: `${Math.random() * 90 + 5}%`,
        animation: `float-subtle ${Math.random() * 5 + 5}s ease-in-out infinite alternate`,
        animationDelay: `${Math.random() * 2}s`
      }
    }));
    setHearts(initialHearts);
  }, []);

  const handleClick = async (id: number) => {
    const heart = hearts.find(h => h.id === id);
    if (!heart || heart.clicked) return;
    
    if (player.current?.loaded) {
        await Tone.start();
        player.current?.start();
    }

    addLove(1); // Add love for each heart clicked
    setRevealedReason(reasons[id]);
    setLastClickedId(id);

    setTimeout(() => {
      const newHearts = hearts.map((h) =>
        h.id === id ? { ...h, clicked: true } : h
      );
      setHearts(newHearts);

      if (newHearts.every((h) => h.clicked)) {
        setTimeout(() => setAllClicked(true), 1000);
      }
    }, 500); // Wait for animation
  };

  const clickedCount = hearts.filter(h => h.clicked).length;
  const progress = (clickedCount / reasons.length) * 100;

  return (
    <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl md:text-5xl text-primary">
          Reasons I’m Obsessed With You
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="h-20 flex items-center justify-center text-center">
            {revealedReason ? (
                <p key={lastClickedId} className="text-2xl font-body text-card-foreground animate-fade-in text-balance">
                    {revealedReason}
                </p>
            ) : (
                <p className="text-lg font-body text-muted-foreground">Click a heart to reveal a reason...</p>
            )}
        </div>
        <div className="relative h-[400px] w-full max-w-4xl mx-auto border-2 border-dashed border-primary/20 rounded-lg">
          {hearts.map((heart) => (
            <button
              key={heart.id}
              onClick={() => handleClick(heart.id)}
              className={cn(
                "absolute transition-all duration-500",
                heart.clicked ? "opacity-0 scale-0 pointer-events-none" : "opacity-100 scale-100",
                heart.id === lastClickedId && "animate-heart-pop"
              )}
              style={heart.style}
              aria-label={`Reason ${heart.id + 1}`}
            >
              <Heart className="w-10 h-10 text-primary/80 fill-primary/60 hover:scale-125 hover:fill-primary transition-transform duration-200" />
            </button>
          ))}
        </div>
        <div className="w-full max-w-md px-4 pt-2">
            <Progress value={progress} className="h-3 bg-primary/20" />
            <p className="text-center text-sm text-muted-foreground mt-2">{clickedCount} / {reasons.length} reasons found</p>
        </div>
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
