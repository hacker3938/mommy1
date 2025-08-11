
"use client";

import { useState, useRef } from "react";
import * as Tone from "tone";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useLove } from "@/context/LoveContext";

const letters = [
  {
    trigger: "Open when you miss me...",
    content: "Then you should have this open all the time, because I'm always missing you. Close your eyes for a second and imagine me wrapping my arms around you. Can you feel it? I'm right there.",
    points: 3,
  },
  {
    trigger: "Open when you can't sleep...",
    content: "Is it because you're thinking about me? Because I'm definitely awake thinking about you. Just listen to the sound of my voice in your head, count my heartbeats, and drift off knowing you're safe with me.",
    points: 3,
  },
  {
    trigger: "Open when you're mad at me...",
    content: "Okay, first of all, stop being cute when you're mad. It's distracting. Second, whatever I did, I'm sorry. I'd rather have a bad day with you than a good day with anyone else. Now, can I have a kiss?",
    points: 3,
  },
];

export function OpenWhenLetters() {
  const { addLove } = useLove();
  const openedOnce = useRef<Set<string>>(new Set());
  const player = useRef<Tone.Player | null>(null);

  useState(() => {
    player.current = new Tone.Player({
        url: "/audio/letter-open.mp3",
        onload: () => console.log("Letter sound loaded"),
    }).toDestination();
    return () => player.current?.dispose();
  });

  const handleOpen = async (trigger: string, points: number) => {
    if (player.current?.loaded) {
      await Tone.start();
      player.current.start();
    }
    if (!openedOnce.current.has(trigger)) {
      addLove(points);
      openedOnce.current.add(trigger);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">Open When...</CardTitle>
        <CardDescription className="text-center font-body text-lg">
          A special letter for every mood.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Accordion type="single" collapsible className="w-full">
          {letters.map((letter) => (
            <AccordionItem key={letter.trigger} value={letter.trigger}>
              <AccordionTrigger
                onClick={() => handleOpen(letter.trigger, letter.points)}
                className="font-body text-xl hover:no-underline"
              >
                {letter.trigger}
              </AccordionTrigger>
              <AccordionContent className="font-body text-lg text-foreground/80 p-4">
                {letter.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
