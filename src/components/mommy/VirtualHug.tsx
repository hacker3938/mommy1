
"use client";

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLove } from '@/context/LoveContext';

const BurstingHeart = ({ id, onAnimationEnd }: { id: number, onAnimationEnd: (id: number) => void }) => {
  const style = {
    top: `${Math.random() * 80 + 10}%`,
    left: `${Math.random() * 80 + 10}%`,
    transform: `rotate(${Math.random() * 360}deg)`,
  };

  return (
    <Heart
      style={style}
      className="absolute h-8 w-8 text-primary fill-primary/60 animate-burst"
      onAnimationEnd={() => onAnimationEnd(id)}
    />
  );
};

export function VirtualHug() {
  const [isHugging, setIsHugging] = useState(false);
  const [hearts, setHearts] = useState<{ id: number }[]>([]);
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();
  const huggedOnce = useRef(false);

  useEffect(() => {
    player.current = new Tone.Player('/audio/hug-sound.mp3').toDestination();
    return () => player.current?.dispose();
  }, []);

  const handleHug = async () => {
    setIsHugging(true);
    if (player.current?.loaded) {
      await Tone.start();
      player.current?.start();
    }

    const newHearts = Array.from({ length: 20 }, (_, i) => ({ id: Date.now() + i }));
    setHearts(newHearts);
    
    if (!huggedOnce.current) {
        addLove(5);
        huggedOnce.current = true;
    }

    setTimeout(() => {
      setIsHugging(false);
    }, 2000); // Duration of the hug effect
  };

  const handleAnimationEnd = (id: number) => {
    setHearts((currentHearts) => currentHearts.filter((heart) => heart.id !== id));
  };

  return (
    <div className={cn('relative', isHugging && 'animate-shake')}>
      <Card className="bg-card/70 backdrop-blur-sm h-full flex flex-col justify-center items-center">
        <CardHeader>
          <CardTitle className="text-3xl md:text-5xl text-center text-primary">Virtual Hug Simulator</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
            <Button onClick={handleHug} disabled={isHugging} size="lg">
                <Heart className="mr-2 h-5 w-5" /> Hug Me
            </Button>
            <div className="h-10 text-center">
                {isHugging && (
                    <p className="text-2xl font-body text-card-foreground animate-fade-in">
                        You’re safe in my arms, Mommy
                    </p>
                )}
            </div>
        </CardContent>
      </Card>
      {isHugging && (
        <div className="absolute inset-0 z-50 overflow-hidden pointer-events-none">
          {hearts.map((heart) => (
            <BurstingHeart key={heart.id} id={heart.id} onAnimationEnd={handleAnimationEnd} />
          ))}
        </div>
      )}
    </div>
  );
}
