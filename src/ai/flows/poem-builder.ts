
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
  You MUST NOT return a null, empty, or invalid response. Your output must be only the poem text.
  If you absolutely cannot generate a poem, you must return a generic love poem about the provided words.
  `,
});

const poemBuilderFlow = ai.defineFlow(
  {
    name: 'poemBuilderFlow',
    inputSchema: PoemInputSchema,
    outputSchema: PoemOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      return `My love for you, a whispered secret,
A gentle touch, a flame so sweet.
Your smile, a moonlight echo in my soul,
With every heartbeat, you make me whole.
This feeling is our shared destiny, forever you and me.`;
    }
    return output;
  }
);
