'use server';
/**
 * @fileOverview An AI agent for generating engaging video descriptions and category suggestions.
 *
 * - generateVideoDescription - A function that generates video descriptions and categories.
 * - AiVideoDescriptionGeneratorInput - The input type for the generateVideoDescription function.
 * - AiVideoDescriptionGeneratorOutput - The return type for the generateVideoDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiVideoDescriptionGeneratorInputSchema = z.object({
  videoTitle: z
    .string()
    .describe('The main title of the video for which to generate a description.'),
  telegramMetadata: z
    .string()
    .optional()
    .describe('Additional metadata from Telegram messages, if available.'),
});
export type AiVideoDescriptionGeneratorInput = z.infer<
  typeof AiVideoDescriptionGeneratorInputSchema
>;

const AiVideoDescriptionGeneratorOutputSchema = z.object({
  description: z
    .string()
    .describe('An engaging and SEO-friendly description for the video.'),
  categories: z
    .array(z.string())
    .describe('A list of suggested categories for the video.'),
});
export type AiVideoDescriptionGeneratorOutput = z.infer<
  typeof AiVideoDescriptionGeneratorOutputSchema
>;

export async function generateVideoDescription(
  input: AiVideoDescriptionGeneratorInput
): Promise<AiVideoDescriptionGeneratorOutput> {
  return aiVideoDescriptionGeneratorFlow(input);
}

const aiVideoDescriptionGeneratorPrompt = ai.definePrompt({
  name: 'aiVideoDescriptionGeneratorPrompt',
  input: {schema: AiVideoDescriptionGeneratorInputSchema},
  output: {schema: AiVideoDescriptionGeneratorOutputSchema},
  prompt: `You are an expert content creator and SEO specialist for video platforms like YouTube.
Your task is to generate an engaging video description and suggest relevant categories based on the provided video title and any additional Telegram metadata.

Instructions:
1. Create a detailed and appealing description that encourages viewers to watch and is optimized for search engines.
2. Suggest 3-5 relevant categories that would help with discoverability.

Video Title: {{{videoTitle}}}

{{#if telegramMetadata}}
Additional Telegram Metadata: {{{telegramMetadata}}}
{{/if}}
`,
});

const aiVideoDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'aiVideoDescriptionGeneratorFlow',
    inputSchema: AiVideoDescriptionGeneratorInputSchema,
    outputSchema: AiVideoDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await aiVideoDescriptionGeneratorPrompt(input);
    return output!;
  }
);
