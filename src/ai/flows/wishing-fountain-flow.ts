
'use server';

/**
 * @fileOverview A Genkit flow for saving a user's wish from the wishing fountain to Formspree.
 *
 * - saveWish - A function that handles saving the wish.
 * - WishInput - The input type for the saveWish function.
 * - WishOutput - The return type for the saveWish function (void).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WishInputSchema = z.object({
  wish: z.string().describe('The wish text from the user.'),
});
export type WishInput = z.infer<typeof WishInputSchema>;

const WishOutputSchema = z.void();
export type WishOutput = z.infer<typeof WishOutputSchema>;

export async function saveWish(input: WishInput): Promise<WishOutput> {
  return wishingFountainFlow(input);
}

const wishingFountainFlow = ai.defineFlow(
  {
    name: 'wishingFountainFlow',
    inputSchema: WishInputSchema,
    outputSchema: WishOutputSchema,
  },
  async ({ wish }) => {
    const formspreeEndpoint = 'https://formspree.io/f/mzzvobvd';

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          wish: wish,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const responseBody = await response.text();
        console.error('Formspree submission failed:', response.status, responseBody);
        throw new Error('Failed to submit wish to Formspree.');
      }

      console.log('Wish successfully submitted to Formspree.');

    } catch (error) {
      console.error('Error submitting wish to Formspree:', error);
      // Re-throw the error to be caught by the calling component
      throw error;
    }
    
    return;
  }
);
