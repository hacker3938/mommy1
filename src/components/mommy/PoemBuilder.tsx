
"use client";

import { useState, useEffect, useMemo, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { generatePoem } from '@/ai/flows/poem-builder';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLove } from '@/context/LoveContext';
import { Loader2, Wand2 } from 'lucide-react';

const words = [
    'Secret', 'Heartbeat', 'Kiss', 'Forever', 'Smile', 'Obsession', 
    'Touch', 'Whisper', 'Flame', 'Moonlight', 'Soul', 'Crave', 
    'Destiny', 'Echo', 'Sweet', 'Mine', 'Tease', 'Gravity'
];

type FloatingWord = {
    word: string;
    style: React.CSSProperties;
}

export function PoemBuilder() {
    const [floatingWords, setFloatingWords] = useState<FloatingWord[]>([]);
    const [selectedWords, setSelectedWords] = useState<string[]>([]);
    const [poem, setPoem] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { addLove } = useLove();
    const builtPoem = useRef(false);

    useEffect(() => {
        const generateStyles = () => words.map(word => ({
            word,
            style: {
                top: `${Math.random() * 85 + 5}%`,
                left: `${Math.random() * 85 + 5}%`,
                animation: `float-subtle ${Math.random() * 6 + 6}s ease-in-out infinite alternate`,
                animationDelay: `${Math.random() * 3}s`
            }
        }));
        setFloatingWords(generateStyles());
    }, []);

    const handleWordClick = (word: string) => {
        if (selectedWords.length >= 5 || selectedWords.includes(word)) return;
        setSelectedWords(prev => [...prev, word]);
    };

    const handleReset = () => {
        setSelectedWords([]);
    };

    const handleGeneratePoem = async () => {
        if (selectedWords.length !== 5 || isLoading) return;
        setIsLoading(true);
        try {
            const result = await generatePoem({ words: selectedWords });
            setPoem(result);
            if (!builtPoem.current) {
                addLove(10);
                builtPoem.current = true;
            }
        } catch (error) {
            console.error("Failed to generate poem:", error);
            setPoem("My heart is too full of you to write... please try again.");
        } finally {
            setIsLoading(false);
            setIsDialogOpen(true);
        }
    };

    return (
        <>
            <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl md:text-5xl text-primary">Love Poem Builder</CardTitle>
                    <CardDescription className="font-body text-lg">
                        Pick 5 words from the cloud, and I'll write a poem for you, Mommy.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6">
                    <div className="relative h-[300px] w-full max-w-4xl mx-auto rounded-lg">
                        {floatingWords.map(({ word, style }) => (
                            <button
                                key={word}
                                onClick={() => handleWordClick(word)}
                                disabled={selectedWords.length >= 5}
                                style={style}
                                className={cn(
                                    "absolute px-4 py-2 text-lg rounded-full transition-all duration-300",
                                    selectedWords.includes(word)
                                        ? "bg-primary text-primary-foreground scale-110 shadow-lg"
                                        : "bg-background/80 text-foreground hover:bg-accent hover:text-accent-foreground",
                                    selectedWords.length >= 5 && !selectedWords.includes(word) && "opacity-50 pointer-events-none"
                                )}
                            >
                                {word}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 h-20">
                        {selectedWords.length > 0 ? (
                             selectedWords.map(word => (
                                <div key={word} className="bg-primary/20 text-primary-foreground px-4 py-2 rounded-full text-lg animate-fade-in">
                                    {word}
                                </div>
                            ))
                        ) : (
                            <p className="text-muted-foreground font-body">Your chosen words will appear here...</p>
                        )}
                    </div>
                    <div className="flex gap-4">
                        <Button onClick={handleReset} variant="outline" disabled={selectedWords.length === 0}>Reset</Button>
                        <Button onClick={handleGeneratePoem} disabled={selectedWords.length !== 5 || isLoading}>
                            {isLoading ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <Wand2 className="mr-2"/>
                            )}
                            Write My Poem
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>A Poem For My Love</AlertDialogTitle>
                        <AlertDialogDescription className="font-body text-xl whitespace-pre-wrap text-foreground/90 py-4 text-balance">
                            {poem}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => setIsDialogOpen(false)}>Close</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
