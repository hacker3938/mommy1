
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// From all interactable components:
// ObsessionGame: 30 hearts * 1 point = 30
// LoveLetter: 6 pages * 2 points = 12
// MessageJar: 1 click * 5 points = 5
// StealAKiss: 1 click * 10 points = 10
// VirtualHug: 1 click * 5 points = 5
// FindMyHeartHunt: 5 hearts * 3 points = 15
// PoemBuilder: 1 poem * 10 points = 10
// OpenWhenLetters: 3 letters * 3 points = 9
// TruthOrDare: 1 action * 5 points = 5
// LoveSoundboard: 4 sounds * 2 points = 8
// WishingFountain: 1 wish * 5 points = 5
// Total = 114
const TOTAL_POSSIBLE_LOVE = 114;

interface LoveContextType {
  lovePoints: number;
  totalPossibleLove: number;
  addLove: (points: number) => void;
}

const LoveContext = createContext<LoveContextType | undefined>(undefined);

export const LoveProvider = ({ children }: { children: ReactNode }) => {
  const [lovePoints, setLovePoints] = useState(0);

  const addLove = (points: number) => {
    setLovePoints(prevPoints => Math.min(prevPoints + points, TOTAL_POSSIBLE_LOVE));
  };

  return (
    <LoveContext.Provider value={{ lovePoints, totalPossibleLove: TOTAL_POSSIBLE_LOVE, addLove }}>
      {children}
    </LoveContext.Provider>
  );
};

export const useLove = () => {
  const context = useContext(LoveContext);
  if (context === undefined) {
    throw new Error('useLove must be used within a LoveProvider');
  }
  return context;
};
