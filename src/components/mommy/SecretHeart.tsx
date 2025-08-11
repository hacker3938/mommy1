
"use client";

import { Heart } from "lucide-react";
import * as Tone from "tone";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { useLove } from "@/context/LoveContext";

export function SecretHeart() {
  const { toast } = useToast();
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();
  const clickedOnce = useRef(false);

  useEffect(() => {
    player.current = new Tone.Player("/audio/secret-message.mp3").toDestination();
    return () => player.current?.dispose();
  }, []);

  const handleClick = async () => {
    if (player.current?.loaded) {
      await Tone.start();
      player.current?.start();
    }
    toast({
      title: "Found me, Mommy? 😏",
      description: "Now come closer… I’m not done with you yet.",
      duration: 5000,
    });
    if (!clickedOnce.current) {
      addLove(10);
      clickedOnce.current = true;
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className="fixed bottom-5 left-5 z-20 h-14 w-14 rounded-full animate-glow"
      aria-label="Secret surprise"
    >
      <Heart className="h-10 w-10 text-primary/80 fill-primary/60 transition-transform duration-200 hover:scale-110" />
    </Button>
  );
}
