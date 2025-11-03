'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-powered image optimization.
 *
 * The flow takes an image and a set of rules as input, and uses AI to iteratively
 * resize and compress the image until it meets the specified requirements.
 *
 * @exported
 * - `aiPoweredImageOptimization`: The main function to trigger the image optimization flow.
 * - `AiPoweredImageOptimizationInput`: The input type for the `aiPoweredImageOptimization` function.
 * - `AiPoweredImageOptimizationOutput`: The output type for the `aiPoweredImageOptimization` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPoweredImageOptimizationInputSchema = z.object({
  image_base64: z
    .string()
    .describe(
      "The image to optimize, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  width: z.number().describe('The target width of the image in pixels.'),
  height: z.number().describe('The target height of the image in pixels.'),
  max_kb: z.number().describe('The maximum file size of the image in kilobytes.'),
  format: z.string().describe('The target format of the image (e.g., jpg, png).'),
});
export type AiPoweredImageOptimizationInput = z.infer<typeof AiPoweredImageOptimizationInputSchema>;

const AiPoweredImageOptimizationOutputSchema = z.object({
  image_base64: z.string().describe('The optimized image as a base64 encoded string.'),
  width: z.number().describe('The width of the optimized image.'),
  height: z.number().describe('The height of the optimized image.'),
  file_size_kb: z.number().describe('The file size of the optimized image in kilobytes.'),
  format: z.string().describe('The format of the optimized image.'),
});
export type AiPoweredImageOptimizationOutput = z.infer<typeof AiPoweredImageOptimizationOutputSchema>;

export async function aiPoweredImageOptimization(
  input: AiPoweredImageOptimizationInput
): Promise<AiPoweredImageOptimizationOutput> {
  return aiPoweredImageOptimizationFlow(input);
}

const aiPoweredImageOptimizationPrompt = ai.definePrompt({
  name: 'aiPoweredImageOptimizationPrompt',
  input: { schema: AiPoweredImageOptimizationInputSchema },
  output: { schema: AiPoweredImageOptimizationOutputSchema },
  prompt: `You are an AI image optimization expert. Your goal is to resize and compress the given image to match the specified requirements.

  The image must have the following properties:
  - Width: {{width}} pixels
  - Height: {{height}} pixels
  - Maximum file size: {{max_kb}} KB
  - Format: {{format}}

  Here's the original image:
  {{media url=image_base64}}

  Return the optimized image as a base64 encoded string, along with its width, height, file size (in KB), and format.

  Make sure you set the output fields to the appropriate values.`,
});

import sharp from 'sharp';

const aiPoweredImageOptimizationFlow = ai.defineFlow(
  {
    name: 'aiPoweredImageOptimizationFlow',
    inputSchema: AiPoweredImageOptimizationInputSchema,
    outputSchema: AiPoweredImageOptimizationOutputSchema,
  },
  async input => {
    const { image_base64, width, height, max_kb, format } = input;
    // Extract the base64 data from the data URI
    const base64Data = image_base64.split(';base64,').pop();
    if (!base64Data) {
      throw new Error('Invalid image data URI.');
    }

    // Decode the base64 data to a Buffer
    const buffer = Buffer.from(base64Data, 'base64');

    let quality = 85;
    let optimizedImageBuffer: Buffer = await sharp(buffer)
      .resize(width, height, { fit: 'fill' })
      .toFormat(format, { quality })
      .toBuffer();

    while (optimizedImageBuffer.length / 1024 > max_kb && quality > 10) {
      quality -= 10;
      optimizedImageBuffer = await sharp(buffer)
        .resize(width, height, { fit: 'fill' })
        .toFormat(format, { quality })
        .toBuffer();
    }

    const optimizedImageBase64 = optimizedImageBuffer.toString('base64');
    const fileSizeInKb = optimizedImageBuffer.length / 1024;

    const output: AiPoweredImageOptimizationOutput = {
      image_base64: `data:image/${format};base64,${optimizedImageBase64}`,
      width: width,
      height: height,
      file_size_kb: fileSizeInKb,
      format: format,
    };

    return output;
  }
);
