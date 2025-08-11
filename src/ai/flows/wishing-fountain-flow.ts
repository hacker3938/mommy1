
'use server';

/**
 * @fileOverview A Genkit flow for saving a user's wish from the wishing fountain.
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

// In a real application, this flow would save the wish to a database (e.g., Firestore).
// For this prototype, we will just log it to the server console.
const wishingFountainFlow = ai.defineFlow(
  {
    name: 'wishingFountainFlow',
    inputSchema: WishInputSchema,
    outputSchema: WishOutputSchema,
  },
  async ({ wish }) => {
    console.log(`========================================`);
    console.log(`💖 A new wish has been made! 💖`);
    console.log(`Wish: "${wish}"`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`========================================`);

    // Here you would add code to save the wish to a database.
    // Example (conceptual):
    // await db.collection('wishes').add({
    //   text: wish,
    //   createdAt: new Date(),
    // });
    
    return;
  }
);
