
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Progress } from '../ui/progress';
import { useLove } from '@/context/LoveContext';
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

export function LoveMeter() {
  const { lovePoints, totalPossibleLove } = useLove();
  const [isComplete, setIsComplete] = useState(false);

  const progress = (lovePoints / totalPossibleLove) * 100;

  useEffect(() => {
    if (progress >= 100 && !isComplete) {
      const timer = setTimeout(() => setIsComplete(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, isComplete]);

  return (
    <>
      <Card className="bg-card/70 backdrop-blur-sm overflow-hidden">
        <CardHeader>
          <CardTitle className="text-3xl md:text-5xl text-center text-primary">
            Our Love Progress
          </CardTitle>
          <CardDescription className="text-center font-body text-lg">
            The more you explore, the more our love grows... ❤️
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 p-8">
            <Progress value={progress} className="h-4 w-full max-w-md" />
            <p className="text-sm text-muted-foreground">{lovePoints} / {totalPossibleLove} Love Points</p>
        </CardContent>
      </Card>

      <AlertDialog open={isComplete} onOpenChange={setIsComplete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Our Love is at 100%!</AlertDialogTitle>
            <AlertDialogDescription className="font-body text-xl text-foreground/90 py-4 text-balance">
              You did it, Mommy. You explored every secret I left for you. This is just a small reminder of how much you mean to me. I love you, endlessly.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsComplete(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
