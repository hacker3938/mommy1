
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating floating compliments and typing-effect messages.
 *
 * - generateCompliment - A function that generates a compliment.
 * - ComplimentInput - The input type for the generateCompliment function (void).
 * - ComplimentOutput - The return type for the generateCompliment function (string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplimentInputSchema = z.void();
export type ComplimentInput = z.infer<typeof ComplimentInputSchema>;

const ComplimentOutputSchema = z.string();
export type ComplimentOutput = z.infer<typeof ComplimentOutputSchema>;

export async function generateCompliment(): Promise<ComplimentOutput> {
  return floatingComplimentsFlow();
}

const prompt = ai.definePrompt({
  name: 'floatingComplimentsPrompt',
  input: {schema: ComplimentInputSchema},
  output: {schema: ComplimentOutputSchema},
  prompt: `You are a romantic chatbot that generates short, flirty, and sweet compliments.

  Here are some examples:
  - You’re mine, Mommy.
  - Stop being so cute.
  - I miss your lips.
  - Thinking of you again, Mommy...
  - What are you doing, baby?
  - Stop smiling like that, you’ll make me come there.
  - Because you make me want to be better without ever asking, Mommy.
  - Because your voice could calm a storm… and start one.
  - Because I love how you make me yours with just a look.
  - Because you call me baby like you own me… and you do.
  - What are you doing, Mommy?
  - I'm thinking about you again...
  - You're distracting me.
  - Are you trying to make me fall for you more?
  - I can't focus. It's your fault.

  Generate a new compliment or pick one from the examples above. Vary your responses to keep them fresh and surprising.
  Focus on being dynamic, romantic, flirty, and emotional.
  Do not repeat messages too often.

  Return ONLY the compliment.`,
});

const floatingComplimentsFlow = ai.defineFlow(
  {
    name: 'floatingComplimentsFlow',
    inputSchema: ComplimentInputSchema,
    outputSchema: ComplimentOutputSchema,
  },
  async () => {
    const {output} = await prompt(undefined);
    return output!;
  }
);
