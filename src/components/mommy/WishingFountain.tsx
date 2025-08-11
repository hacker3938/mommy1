
"use client";

import { useState, useRef } from "react";
import * as Tone from "tone";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useLove } from "@/context/LoveContext";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Droplets, Sparkles } from "lucide-react";
import { saveWish } from "@/ai/flows/wishing-fountain-flow";

export function WishingFountain() {
  const [wish, setWish] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const player = useRef<Tone.Player | null>(null);
  const { addLove } = useLove();
  const { toast } = useToast();
  const wishedOnce = useRef(false);

  useState(() => {
    player.current = new Tone.Player({
      url: '/audio/fountain-coin.mp3',
    }).toDestination();
    return () => player.current?.dispose();
  });

  const handleSubmit = async () => {
    if (!wish.trim() || isLoading) return;
    setIsLoading(true);

    try {
      await saveWish({ wish });

      if (player.current?.loaded) {
        await Tone.start();
        player.current?.start();
      }

      toast({
        title: "Your Wish is Safe With Me",
        description: "I'll make sure it comes true, Mommy.",
        duration: 4000,
      });

      if (!wishedOnce.current) {
        addLove(5);
        wishedOnce.current = true;
      }
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setWish("");
      }, 5000)

    } catch (error) {
      console.error("Failed to save wish:", error);
      toast({
        title: "Oh no!",
        description: "The fountain seems to be sleeping. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl md:text-5xl text-primary">Wishing Fountain</CardTitle>
        <CardDescription className="font-body text-lg">
          Make a wish, my love. I'll keep it safe for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 p-6">
        {isSubmitted ? (
            <div className="text-center min-h-[150px] flex flex-col justify-center items-center gap-4 animate-fade-in">
                <Sparkles className="w-16 h-16 text-primary/80 animate-pulse"/>
                <p className="text-2xl font-body text-card-foreground">
                    Your wish has been cast...
                </p>
            </div>
        ) : (
            <>
                <Textarea
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Type your deepest wish here, Mommy..."
                    className="max-w-md text-base"
                    rows={3}
                />
                <Button onClick={handleSubmit} disabled={isLoading || !wish.trim()}>
                    {isLoading ? (
                    <Loader2 className="animate-spin" />
                    ) : (
                    <Droplets className="mr-2" />
                    )}
                    Toss it in the Fountain
                </Button>
            </>
        )}
      </CardContent>
    </Card>
  );
}
