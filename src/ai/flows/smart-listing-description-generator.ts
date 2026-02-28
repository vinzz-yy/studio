'use server';
/**
 * @fileOverview An AI tool to generate engaging marketing descriptions for commercial spaces.
 *
 * - generateListingDescription - A function that handles the generation of the description.
 * - GenerateListingDescriptionInput - The input type for the generateListingDescription function.
 * - GenerateListingDescriptionOutput - The return type for the generateListingDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateListingDescriptionInputSchema = z.object({
  spaceName: z.string().describe('The name or identifier of the commercial space.').optional(),
  squareFootage: z.number().describe('The total square footage of the commercial space.'),
  location: z.string().describe('The general location or neighborhood of the commercial space.').optional(),
  amenities: z.array(z.string()).describe('A list of key amenities available with the space (e.g., high-speed internet, conference rooms, natural light, 24/7 access).'),
  features: z.array(z.string()).describe('A list of specific features of the property or building (e.g., modern design, ample parking, nearby public transport, recent renovations).'),
  targetAudience: z.string().describe('The intended target audience for the space (e.g., tech startups, creative agencies, retail).').optional(),
  keywords: z.array(z.string()).describe('A list of important keywords or phrases to include in the description.').optional(),
});
export type GenerateListingDescriptionInput = z.infer<typeof GenerateListingDescriptionInputSchema>;

const GenerateListingDescriptionOutputSchema = z.object({
  description: z.string().describe('An engaging and informative marketing description for the commercial space.'),
});
export type GenerateListingDescriptionOutput = z.infer<typeof GenerateListingDescriptionOutputSchema>;

export async function generateListingDescription(input: GenerateListingDescriptionInput): Promise<GenerateListingDescriptionOutput> {
  return smartListingDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartListingDescriptionPrompt',
  input: { schema: GenerateListingDescriptionInputSchema },
  output: { schema: GenerateListingDescriptionOutputSchema },
  prompt: `You are an expert commercial real estate marketing specialist. Your task is to craft an engaging, informative, and persuasive marketing description for a vacant commercial space.

Here are the details of the space:

Space Name: {{spaceName}}
Square Footage: {{{squareFootage}}} sq ft
Location: {{location}}

Amenities:
{{#each amenities}}- {{{this}}}
{{/each}}

Features:
{{#each features}}- {{{this}}}
{{/each}}

{{#if targetAudience}}Target Audience: {{targetAudience}}
{{/if}}

{{#if keywords}}Keywords to include: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

Craft a compelling marketing description that highlights the space's best attributes, appeals to the specified target audience if provided, and encourages potential tenants to inquire. The description should be professional, concise, and persuasive. Focus on creating a sense of opportunity and value for the prospective tenant. The output must be in JSON format.`,
});

const smartListingDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'smartListingDescriptionGeneratorFlow',
    inputSchema: GenerateListingDescriptionInputSchema,
    outputSchema: GenerateListingDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
