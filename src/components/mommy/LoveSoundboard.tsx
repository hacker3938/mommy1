
"use client";

import { useState, useRef } from "react";
import * as Tone from "tone";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Laugh, Mic, Waves } from "lucide-react";
import { useLove } from "@/context/LoveContext";
import { generateAudio } from "@/ai/flows/tts-flow";
import { useToast } from "@/hooks/use-toast";

const soundboardItems = [
  { id: "love", text: "I love you, Mommy.", icon: Heart, points: 2 },
  { id: "laugh", text: "haha", icon: Laugh, localAudio: "/audio/laugh.mp3", points: 2 },
  { id: "kiss", text: "Mwah!", icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M10 10c-2 2-2 5 0 7s5 2 7 0" /><path d="M14 14c2-2 2-5 0-7s-5-2-7 0" /><path d="M7.5 16.5c-1-1-1.5-3-1.5-4.5" /><path d="M16.5 7.5c1 1 1.5 3 1.5 4.5" /></svg>, localAudio: "/audio/mwah.mp3", points: 2 },
  { id: "whisper", text: "Mommy...", icon: Mic, points: 2 },
];

export function LoveSoundboard() {
  const [loading, setLoading] = useState<string | null>(null);
  const players = useRef<Map<string, Tone.Player>>(new Map());
  const { addLove } = useLove();
  const { toast } = useToast();
  const playedOnce = useRef<Set<string>>(new Set());

  const handlePlay = async (item: typeof soundboardItems[0]) => {
    if (loading) return;

    if (players.current.has(item.id)) {
      const player = players.current.get(item.id)!;
      await Tone.start();
      player.start();
    } else if (item.localAudio) {
      setLoading(item.id);
      const player = new Tone.Player({
        url: item.localAudio,
        onload: async () => {
            players.current.set(item.id, player);
            await Tone.start();
            player.start();
            setLoading(null);
        },
        onerror: () => {
            setLoading(null);
            toast({ title: "Error", description: "Could not load sound."});
        }
      }).toDestination();
    } else {
      setLoading(item.id);
      try {
        const result = await generateAudio({ text: item.text, whisper: item.id === 'whisper' });
        if (result.media) {
          const player = new Tone.Player({
            url: result.media,
            onload: async () => {
              players.current.set(item.id, player);
              await Tone.start();
              player.start();
              setLoading(null);
            },
            onerror: () => {
                setLoading(null);
                toast({ title: "Error", description: "Could not play audio."});
            }
          }).toDestination();
        }
      } catch (error) {
        console.error("Failed to generate audio:", error);
        toast({ title: "Error", description: "Could not generate audio."});
        setLoading(null);
      }
    }

    if (!playedOnce.current.has(item.id)) {
      addLove(item.points);
      playedOnce.current.add(item.id);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-3xl md:text-5xl text-center text-primary">Love Soundboard</CardTitle>
        <CardDescription className="text-center font-body text-lg">
          Click a button to hear me...
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
        {soundboardItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              onClick={() => handlePlay(item)}
              disabled={!!loading}
              className="h-24 flex-col gap-2 text-lg"
            >
              {loading === item.id ? (
                <Waves className="h-6 w-6 animate-pulse" />
              ) : (
                <Icon className="h-6 w-6" />
              )}
              {item.text.split(',')[0]}
            </Button>
          )
        })}
      </CardContent>
    </Card>
  );
}
