
"use client";

import { useState, useRef, useEffect } from 'react';
import * as Tone from 'tone';
import { Heart } from 'lucide-react';
import { Button } from '../ui/button';
import { useLove } from '@/context/LoveContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const hiddenHearts = [
  { id: 1, message: "Found one... you're getting warmer, Mommy.", position: "top-1/4 left-[5%]", points: 3 },
  { id: 2, message: "Another one! Keep looking...", position: "top-1/2 right-[8%]", points: 3 },
  { id: 3, message: "You're so good at this, my love.", position: "bottom-[15%] left-[20%]", points: 3 },
  { id: 4, message: "Almost there... I can feel you getting closer.", position: "bottom-[30%] right-[15%]", points: 3 },
  { id: 5, message: "You found my heart... just like you did in real life.", position: "top-[5%] right-[50%]", points: 3 },
];

export function FindMyHeartHunt() {
  const [foundHearts, setFoundHearts] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showFinalSurprise, setShowFinalSurprise] = useState(false);
  const { addLove } = useLove();
  const { toast } = useToast();
  const player = useRef<Tone.Player | null>(null);

  useEffect(() => {
    player.current = new Tone.Player('/audio/secret-message.mp3').toDestination();
    return () => player.current?.dispose();
  }, []);

  const handleHeartClick = async (heartId: number, points: number) => {
    if (foundHearts.includes(heartId) || isComplete) return;

    if (player.current?.loaded) {
      await Tone.start();
      player.current.start();
    }

    const heart = hiddenHearts.find(h => h.id === heartId);
    if (heart) {
      toast({
        title: "A Secret From My Heart...",
        description: heart.message,
        duration: 4000,
      });
    }

    const newFoundHearts = [...foundHearts, heartId];
    setFoundHearts(newFoundHearts);
    addLove(points);

    if (newFoundHearts.length === hiddenHearts.length) {
      setIsComplete(true);
      setTimeout(() => setShowFinalSurprise(true), 1000);
    }
  };

  return (
    <>
      {hiddenHearts.map((heart) => (
        <Button
          key={heart.id}
          variant="ghost"
          size="icon"
          onClick={() => handleHeartClick(heart.id, heart.points)}
          className={cn(
            'fixed z-20 h-12 w-12 rounded-full transition-opacity duration-500',
            heart.position,
            foundHearts.includes(heart.id) || isComplete
              ? 'opacity-0 pointer-events-none'
              : 'opacity-100 animate-glow'
          )}
          aria-label={`Find secret heart ${heart.id}`}
        >
          <Heart className="h-8 w-8 text-primary/80 fill-primary/60" />
        </Button>
      ))}

      <AlertDialog open={showFinalSurprise} onOpenChange={setShowFinalSurprise}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You Found All My Hidden Hearts!</AlertDialogTitle>
            <AlertDialogDescription className="font-body text-xl text-foreground/90 py-4 text-balance">
              You’ve always been the best at finding your way into my heart, Mommy. Every beat is for you. Now, come here... I have a real surprise waiting for you.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowFinalSurprise(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
