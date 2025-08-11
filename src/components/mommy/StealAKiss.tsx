
"use client";

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { useToast } from '@/hooks/use-toast';
import { Button } from '../ui/button';
import { useLove } from '@/context/LoveContext';

const KissIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary/80 drop-shadow-lg">
        <path d="M10 10c-2 2-2 5 0 7s5 2 7 0" />
        <path d="M14 14c2-2 2-5 0-7s-5-2-7 0" />
        <path d="M7.5 16.5c-1-1-1.5-3-1.5-4.5" />
        <path d="M16.5 7.5c1 1 1.5 3 1.5 4.5" />
    </svg>
)

export function StealAKiss() {
  const [position, setPosition] = useState({ top: '50%', left: '50%' });
  const [isCaught, setIsCaught] = useState(false);
  const [isVanished, setIsVanished] = useState(false);
  const player = useRef<Tone.Player | null>(null);
  const { toast } = useToast();
  const { addLove } = useLove();
  const caughtOnce = useRef(false);

  useEffect(() => {
    player.current = new Tone.Player('/audio/mwah.mp3').toDestination();
    return () => player.current?.dispose();
  }, []);

  useEffect(() => {
    if (isCaught) return;

    const moveKiss = () => {
      const newTop = `${Math.random() * 80 + 10}%`; // 10% to 90% vertical
      const newLeft = `${Math.random() * 80 + 10}%`; // 10% to 90% horizontal
      setPosition({ top: newTop, left: newLeft });
    };

    const intervalId = setInterval(moveKiss, 1500); // move every 1.5 seconds

    return () => clearInterval(intervalId);
  }, [isCaught]);

  const handleClick = async () => {
    if (isCaught) return;

    setIsCaught(true);
    if (player.current?.loaded) {
      await Tone.start();
      player.current?.start();
    }
    toast({
      title: 'You caught me, Mommy! 😘',
      duration: 3000,
    });
    if (!caughtOnce.current) {
        addLove(10);
        caughtOnce.current = true;
    }

    // Disappear after a moment
    setTimeout(() => {
        setIsVanished(true);
    }, 1000);
  };

  if (isVanished) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="fixed z-40 h-16 w-16 rounded-full transition-all duration-500 ease-in-out hover:scale-110"
      style={{ top: position.top, left: position.left, opacity: isCaught ? 0 : 1, transform: isCaught ? 'scale(1.5)' : 'scale(1)' }}
      aria-label="Steal a kiss"
    >
      <KissIcon />
    </Button>
  );
}
