
'use server';

/**
 * @fileOverview A Genkit flow for generating a flirty "Truth or Dare" question.
 *
 * - generateTruthOrDare - A function that generates a truth or dare.
 * - TruthOrDareInput - The input type for the generateTruthOrDare function.
 * - TruthOrDareOutput - The return type for the generateTruthOrDare function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TruthOrDareInputSchema = z.object({
  type: z.enum(['truth', 'dare']).describe('The type of challenge to generate.'),
});
export type TruthOrDareInput = z.infer<typeof TruthOrDareInputSchema>;

const TruthOrDareOutputSchema = z.string().describe('The generated truth or dare question/statement.');
export type TruthOrDareOutput = z.infer<typeof TruthOrDareOutputSchema>;

export async function generateTruthOrDare(input: TruthOrDareInput): Promise<TruthOrDareOutput> {
  return truthOrDareFlow(input);
}

const prompt = ai.definePrompt({
  name: 'truthOrDarePrompt',
  input: { schema: TruthOrDareInputSchema },
  output: { schema: TruthOrDareOutputSchema },
  prompt: `You are a flirty, romantic chatbot creating a "Truth or Dare" question for your girlfriend, who you call "Mommy". 
  
  Your task is to generate one {{type}}.

  - If the type is "truth", ask a question that is playful, a little spicy, and makes her think about your relationship.
  - If the type is "dare", give her a dare that is fun, flirty, and something she could potentially do right now or soon.

  Examples of Truths:
  - "What's your favorite memory of us so far?"
  - "What's a secret you've never told me about what you find attractive?"
  - "When did you first know you were falling for me?"
  - "What's one thing I do that makes you weak?"

  Examples of Dares:
  - "Send me a picture of your beautiful smile right now."
  - "Dare you to call me and tell me something you love about me."
  - "I dare you to plan our next date night, no hints for me."
  - "Dare you to try and distract me from what I'm doing right now."

  Generate a new, unique, and creative {{type}}.
  Do not repeat the examples.
  Keep it romantic and slightly teasing in tone.
  Return ONLY the generated truth or dare as a single string.
  `,
});

const truthOrDareFlow = ai.defineFlow(
  {
    name: 'truthOrDareFlow',
    inputSchema: TruthOrDareInputSchema,
    outputSchema: TruthOrDareOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
