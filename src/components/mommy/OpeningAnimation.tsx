
"use client";

import { useEffect, useRef, useState } from "react";
import * as Tone from "tone";
import { Button } from "@/components/ui/button";
import { BackgroundHearts } from "./AnimatedHeart";

type Props = {
  onEnter: () => void;
};

const texts = [
  "So… you finally found my secret? 😏",
  "Careful… it’s dangerous to read on. You might fall in love more, Mommy. ❤️",
];

export function OpeningAnimation({ onEnter }: Props) {
  const [textIndex, setTextIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const player = useRef<Tone.Player | null>(null);

  useEffect(() => {
    // A real audio file would be in /public/audio/gentle-music.mp3
    // player.current = new Tone.Player("/audio/gentle-music.mp3").toDestination();
    // player.current.loop = true;
    
    const textTimer = setTimeout(() => {
      setTextIndex(1);
    }, 4000);

    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 7000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(buttonTimer);
      player.current?.dispose();
    };
  }, []);
  
  const handleEnterClick = async () => {
    await Tone.start();
    // player.current?.start();
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-soft-gradient p-4 text-center">
      <BackgroundHearts />
      <div className="relative z-10">
        <p
          key={textIndex}
          className="text-2xl md:text-4xl text-foreground/80 mb-8 max-w-2xl mx-auto text-balance animate-fade-in-up"
        >
          {texts[textIndex]}
        </p>

        {showButton && (
          <Button
            size="lg"
            className="animate-fade-in text-lg"
            onClick={handleEnterClick}
          >
            Take me in, Mommy 😘
          </Button>
        )}
      </div>
    </div>
  );
}
