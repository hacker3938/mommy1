
"use client";

import { useState, useRef } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const outcomes = [
    { name: "Kiss", message: "A kiss is on its way... pucker up, Mommy! 😘" },
    { name: "Hug", message: "Consider yourself hugged... tightly! 🤗" },
    { name: "Date Night", message: "Get ready, because our next date is going to be unforgettable! 💖" },
    { name: "Compliment", message: "You are the most beautiful person I've ever seen. Period. 😍" },
];

export function SpinTheHeart() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [resultIndex, setResultIndex] = useState<number | null>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResultIndex(null);

    const randomIndex = Math.floor(Math.random() * outcomes.length);
    const randomSpins = Math.floor(Math.random() * 4) + 4; // 4-7 spins
    const finalRotation = randomSpins * 360 + (randomIndex * 90);

    if (heartRef.current) {
        heartRef.current.style.transition = 'transform 4s cubic-bezier(0.25, 1, 0.5, 1)';
        heartRef.current.style.transform = `rotate(${finalRotation}deg)`;
    }
    
    setTimeout(() => {
        setIsSpinning(false);
        setResultIndex(randomIndex);
        
        // Reset transition to allow for re-spinning
        setTimeout(() => {
            if (heartRef.current) {
                heartRef.current.style.transition = 'none';
                const currentRotation = finalRotation % 360;
                heartRef.current.style.transform = `rotate(${currentRotation}deg)`;
            }
        }, 500);

        toast({
            title: `It landed on: ${outcomes[randomIndex].name}!`,
            description: outcomes[randomIndex].message,
            duration: 5000,
        });

    }, 4000);
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">Spin the Heart</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-8 p-8">
        <div className="w-48 h-48 flex items-center justify-center">
            <div ref={heartRef} className="relative">
                 <Heart className="w-48 h-48 text-primary/80 fill-primary/60"/>
                 <div className="absolute inset-0 flex items-center justify-center text-primary-foreground font-bold text-xs uppercase transform -rotate-45">
                    <span className="absolute -top-3">Kiss</span>
                    <span className="absolute -right-2">Hug</span>
                    <span className="absolute -bottom-5">Date</span>
                    <span className="absolute -left-5">Compliment</span>
                 </div>
            </div>
        </div>

        <Button onClick={spin} disabled={isSpinning}>
          {isSpinning ? 'Spinning...' : 'Spin for a surprise'}
        </Button>
      </CardContent>
    </Card>
  );
}
