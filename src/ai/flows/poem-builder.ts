
'use server';

/**
 * @fileOverview A Genkit flow for generating a short, romantic poem from a list of words.
 *
 * - generatePoem - A function that generates a poem.
 * - PoemInput - The input type for the generatePoem function.
 * - PoemOutput - The return type for the generatePoem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const PoemInputSchema = z.object({
  words: z.array(z.string()).length(5).describe('A list of exactly 5 words to inspire the poem.'),
});
export type PoemInput = z.infer<typeof PoemInputSchema>;

const PoemOutputSchema = z.string().describe('A short, romantic poem.');
export type PoemOutput = z.infer<typeof PoemOutputSchema>;

export async function generatePoem(input: PoemInput): Promise<PoemOutput> {
  return poemBuilderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'poemBuilderPrompt',
  input: {schema: PoemInputSchema},
  output: {schema: PoemOutputSchema},
  prompt: `You are a world-class poet, known for your deeply romantic and heartfelt verses. 
  A user has selected 5 words to inspire you. 
  
  Your task is to write a short, beautiful, and romantic poem (4-6 lines) that incorporates these five words:
  - {{{words.[0]}}}
  - {{{words.[1]}}}
  - {{{words.[2]}}}
  - {{{words.[3]}}}
  - {{{words.[4]}}}

  The poem should be emotional and flirty, in the same tone as the rest of the application.
  The poem must feel cohesive and natural, not just a list of words.
  Return ONLY the poem as a single string. You must not include a title, any other text, or any markdown formatting.
  You must not return a null, empty, or invalid response. Your output must be only the poem text.
  `,
});

const poemBuilderFlow = ai.defineFlow(
  {
    name: 'poemBuilderFlow',
    inputSchema: PoemInputSchema,
    outputSchema: PoemOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input, { model: googleAI.model('gemini-2.0-flash-preview')});
    return output || `A love poem about ${input.words.join(', ')}.`;
  }
);
