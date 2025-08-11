
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Slider } from '../ui/slider';
import { cn } from '@/lib/utils';

export function LoveMeter() {
  const [sliderValue, setSliderValue] = useState(50);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);

  useEffect(() => {
    if (isRevealed) {
      const timer = setTimeout(() => setSliderValue(100), 100);
      const messageTimer = setTimeout(() => setShowFinalMessage(true), 1100); // 1s animation + delay
      return () => {
        clearTimeout(timer);
        clearTimeout(messageTimer);
      };
    }
  }, [isRevealed]);

  const handleSliderChange = (value: number[]) => {
    if (!isRevealed) {
      setSliderValue(value[0]);
    }
  };

  const handleInteraction = () => {
    if (!isRevealed) {
      setIsRevealed(true);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">
          How much do you love me?
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 p-8">
        <Slider
          value={[sliderValue]}
          onValueChange={handleSliderChange}
          onPointerUp={handleInteraction}
          onTouchEnd={handleInteraction}
          max={100}
          step={1}
          className={cn('w-full max-w-md transition-all', isRevealed && 'pointer-events-none')}
        />
        <div className="h-10 text-center">
            {showFinalMessage && (
                 <p className="text-2xl font-body text-card-foreground animate-fade-in text-balance">
                    Wrong answer, Mommy… it’s always 100% ❤️
                 </p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
