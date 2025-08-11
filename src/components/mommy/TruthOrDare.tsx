
"use client";

import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { generateTruthOrDare } from "@/ai/flows/truth-or-dare-flow";
import { useLove } from "@/context/LoveContext";
import { Loader2, Wand2 } from "lucide-react";

type GameMode = "truth" | "dare";

export function TruthOrDare() {
  const [mode, setMode] = useState<GameMode | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { addLove } = useLove();
  const playedOnce = useRef(false);

  const handleGenerate = async (selectedMode: GameMode) => {
    if (isLoading) return;
    setIsLoading(true);
    setMode(selectedMode);
    try {
      const response = await generateTruthOrDare({ type: selectedMode });
      setResult(response);
      if (!playedOnce.current) {
        addLove(5);
        playedOnce.current = true;
      }
    } catch (error) {
      console.error(`Failed to generate ${selectedMode}:`, error);
      setResult(`My mind is too focused on you to think of a good one... try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  const resetGame = () => {
    setMode(null);
    setResult(null);
  };

  return (
    <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl md:text-5xl text-primary">Truth or Dare</CardTitle>
        <CardDescription className="font-body text-lg">
          Choose wisely, Mommy... this could get interesting.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 p-6">
        {result ? (
          <div className="text-center min-h-[120px] flex flex-col justify-center items-center gap-6">
            <p className="text-2xl font-body text-card-foreground animate-fade-in text-balance">
              <span className="font-bold text-primary capitalize">{mode}:</span> {result}
            </p>
            <Button onClick={resetGame} variant="outline">Play Again</Button>
          </div>
        ) : (
          <div className="flex gap-4 min-h-[120px] justify-center items-center">
            <Button onClick={() => handleGenerate("truth")} disabled={isLoading} size="lg">
              {isLoading && mode === 'truth' ? <Loader2 className="animate-spin" /> : 'Truth'}
            </Button>
            <Button onClick={() => handleGenerate("dare")} disabled={isLoading} size="lg">
              {isLoading && mode === 'dare' ? <Loader2 className="animate-spin" /> : 'Dare'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
