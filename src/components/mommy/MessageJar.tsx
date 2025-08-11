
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

const messages = [
  "You're the reason I believe in magic.",
  "I'm so incredibly lucky to have you.",
  "Your smile is my favorite work of art.",
  "Every moment with you feels like a dream.",
  "You make my world a better place just by being in it.",
  "I fall for you a little more every single day.",
  "Thinking of you makes my heart do a little happy dance.",
  "You're my sunshine on a cloudy day.",
  "I love the way you look at me.",
  "You're more than I ever dreamed of.",
  "My favorite place in the world is right next to you.",
  "You have a heart of gold.",
  "I cherish every memory we've made.",
  "You're the best thing that's ever happened to me.",
  "I'm addicted to the thought of you.",
  "You're my person, forever and always.",
  "I love you more than words can say.",
  "You make me feel like I can do anything.",
  "Your laugh is my favorite sound.",
  "You're beautiful in every single way.",
  "I'm so proud of the person you are.",
  "You inspire me to be better.",
  "I love our adventures together.",
  "You're the missing piece to my puzzle.",
  "My heart belongs to you.",
  "You're my greatest adventure.",
  "I can't imagine my life without you.",
  "You're my safe harbor in any storm.",
  "You make me want to be a better man.",
  "I'm so grateful for your love.",
  "You're the answer to all my prayers.",
  "I love how your mind works.",
  "You're my best friend and my true love.",
  "I'm yours, completely and utterly.",
  "You make my soul sing.",
  "I'm forever yours.",
  "You're my everything.",
  "I love you to the moon and back.",
  "You're the light of my life.",
  "You're my dream come true.",
  "I would choose you, in a hundred lifetimes.",
  "You're my anchor.",
  "My love for you is endless.",
  "You're my masterpiece.",
  "I'm captivated by you.",
  "You're my favorite thought.",
  "I'm crazy about you.",
  "You're my one and only.",
  "You have my whole heart.",
  "You're my paradise.",
  // Add 50 more
  "I love doing life with you.",
  "You're the best part of my day.",
  "I'm so happy you're mine.",
  "You're my forever crush.",
  "I'm still wearing the smile you gave me.",
  "You're the stuff of daydreams.",
  "I love you more than pizza. And that's saying a lot.",
  "You're my favorite notification.",
  "I'm obsessed with us.",
  "You're my happy place.",
  "Every love song is about you.",
  "You're cuter than a basket of puppies.",
  "I love you more than coffee, but please don't make me prove it.",
  "You're the peanut butter to my jelly.",
  "My heart does a little '!!!' when I see you.",
  "You're the person I want to text at 3 am.",
  "I'd pause my game for you.",
  "You're my favorite weirdo.",
  "I like you even when I'm hungry.",
  "You're stuck with me now.",
  "You're the reason I look down at my phone and smile. And then walk into a pole.",
  "I can't wait to see you again.",
  "You're the one I'd share my snacks with.",
  "You're pretty much my favorite of all time in the history of ever.",
  "I'm not a photographer, but I can picture us together.",
  "Are you a magician? Because whenever I look at you, everyone else disappears.",
  "I'm not great at anything, but I'm pretty good at loving you.",
  "You're like a dictionary, you add meaning to my life.",
  "I must be a snowflake, because I've fallen for you.",
  "If you were a vegetable, you'd be a cute-cumber.",
  "You must be tired, because you've been running through my mind all day.",
  "Do you have a map? I keep getting lost in your eyes.",
  "I was feeling a little off today, but you definitely turned me on.",
  "You're so sweet, you're giving me a toothache.",
  "My love for you is like a fractal - it goes on forever.",
  "You're the CSS to my HTML.",
  "Are you a 90-degree angle? Because you are looking right!",
  "I think you're suffering from a lack of Vitamin Me.",
  "You're the password to my happiness.",
  "I'm not a professional, but I'd be happy to give you a private screening.",
  "You're like a fine wine. You get better with age, and I want to get drunk on you.",
  "If being sexy was a crime, you'd be guilty as charged.",
  "I'm not a genie, but I can make your dreams come true.",
  "You're the only one I want to annoy for the rest of my life.",
  "I love you with all my butt. I would say heart, but my butt is bigger.",
  "You're the 'she' to my 'nanigans'.",
  "I knew I loved you when I farted and you didn't run away.",
  "You're the one I want to share my life with. And my Netflix password.",
  "You're my everything. And my everything in between."
];

export function MessageJar() {
  const [message, setMessage] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const player = useRef<Tone.Player | null>(null);

  useEffect(() => {
    player.current = new Tone.Player({
      url: '/audio/cork-pop.mp3',
      onload: () => console.log('Cork pop sound loaded'),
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
