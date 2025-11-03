'use server';

/**
 * @fileOverview This flow parses image requirement specifications from a text description using GenAI.
 *
 * - intelligentSpecParsing - Parses image specs from text.
 * - IntelligentSpecParsingInput - The input type for intelligentSpecParsing.
 * - IntelligentSpecParsingOutput - The output type for intelligentSpecParsing.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentSpecParsingInputSchema = z.object({
  ruleText: z
    .string()
    .describe('A text description of the image requirements, e.g., "Dimensions 200x230px, Size 20–50KB, JPG format".'),
});
export type IntelligentSpecParsingInput = z.infer<typeof IntelligentSpecParsingInputSchema>;

const IntelligentSpecParsingOutputSchema = z.object({
  width: z.number().describe('The required width of the image in pixels.'),
  height: z.number().describe('The required height of the image in pixels.'),
  minKb: z.number().describe('The minimum file size of the image in kilobytes.'),
  maxKb: z.number().describe('The maximum file size of the image in kilobytes.'),
  format: z.string().describe('The required format of the image (e.g., jpg, png).'),
});
export type IntelligentSpecParsingOutput = z.infer<typeof IntelligentSpecParsingOutputSchema>;

export async function intelligentSpecParsing(input: IntelligentSpecParsingInput): Promise<IntelligentSpecParsingOutput> {
  return intelligentSpecParsingFlow(input);
}

const specParsingPrompt = ai.definePrompt({
  name: 'specParsingPrompt',
  input: {schema: IntelligentSpecParsingInputSchema},
  output: {schema: IntelligentSpecParsingOutputSchema},
  prompt: `You are an expert at parsing image requirement specifications from text descriptions.

  Given the following text description of image requirements, extract the width, height, minimum file size, maximum file size, and format.
  Return the values as a JSON object with the following keys: width, height, minKb, maxKb, format.

  Text Description: {{{ruleText}}}
  `,
});

const intelligentSpecParsingFlow = ai.defineFlow(
  {
    name: 'intelligentSpecParsingFlow',
    inputSchema: IntelligentSpecParsingInputSchema,
    outputSchema: IntelligentSpecParsingOutputSchema,
  },
  async input => {
    const {output} = await specParsingPrompt(input);
    return output!;
  }
);
