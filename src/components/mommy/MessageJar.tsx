
"use client";

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';
import { PackageOpen } from 'lucide-react';
import { useLove } from '@/context/LoveContext';

const messages = [
    "If I could hug you right now, I wouldn’t let go.",
    "You’re the first person I think of when I wake up.",
    "I wish you were here lying next to me.",
    "Your laugh is my favorite song.",
    "I crave your presence.",
    "You make everything better.",
    "You’re my safe place.",
    "You’re too adorable.",
    "I’d cross the world for you.",
    "You’re my person.",
    "I can’t wait to be in your arms again.",
    "You’re my peace.",
    "You’re my spark.",
    "I’m yours forever.",
    "You’re my constant.",
    "You’re my sweetest addiction.",
    "You’re my late-night thought.",
    "I love the way you love me.",
    "You’re my home.",
    "You’re my adventure.",
    "You’re my calm.",
    "You’re my storm.",
    "You’re my partner in crime.",
    "You’re my reason.",
    "You’re my forever.",
    "You’re my dream come true.",
    "You’re my sunrise.",
    "You’re my favorite hello.",
    "You’re my hardest goodbye.",
    "You’re my miracle.",
    "You’re my muse.",
    "You’re my smile.",
    "You’re my heartbeat.",
    "You’re my joy.",
    "You’re my secret.",
    "You’re my everything.",
    "You’re my warm hug.",
    "You’re my biggest fan.",
    "You’re my love story.",
    "You’re my happy ending.",
    "You’re my favorite memory.",
    "You’re my future.",
    "You’re my other half.",
    "You’re my light.",
    "You’re my comfort.",
    "You’re my safe word.",
    "You’re my escape.",
    "You’re my soulmate.",
    "You’re my treasure.",
    "You’re my always.",
];

export function MessageJar() {
  const [message, setMessage] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();
  const openedOnce = useRef(false);

  useEffect(() => {
    player.current = new Tone.Player({
      url: '/audio/cork-pop.mp3',
    }).toDestination();
    
    return () => player.current?.dispose();
  }, []);

  const showRandomMessage = async () => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    setMessage(messages[randomIndex]);
    setIsOpen(true);
    if (player.current?.loaded) {
      await Tone.start();
      player.current?.start();
    }
    if (!openedOnce.current) {
        addLove(5);
        openedOnce.current = true;
    }
  };

  return (
    <>
      <Card className="bg-card/70 backdrop-blur-sm h-full flex flex-col justify-center items-center">
        <CardHeader>
          <CardTitle className="text-3xl md:text-5xl text-center text-primary">Message in a Bottle</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
            <Button onClick={showRandomMessage} variant="ghost" className='h-32 w-32 rounded-full hover:bg-primary/10'>
                <PackageOpen className='w-24 h-24 text-primary/80'/>
            </Button>
            <p className="text-lg font-body text-muted-foreground">Click the jar to get a message!</p>
        </CardContent>
      </Card>
      
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>A message for you...</AlertDialogTitle>
            <AlertDialogDescription className="font-body text-xl text-foreground/90 py-4 text-balance">
              {message}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsOpen(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
