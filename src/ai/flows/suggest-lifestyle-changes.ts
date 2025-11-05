'use server';

/**
 * @fileOverview A flow that suggests lifestyle changes based on stroke risk factors.
 *
 * - suggestLifestyleChanges - A function that suggests lifestyle changes.
 * - SuggestLifestyleChangesInput - The input type for the suggestLifestyleChanges function.
 * - SuggestLifestyleChangesOutput - The return type for the suggestLifestyleChanges function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLifestyleChangesInputSchema = z.object({
  age: z.number().describe('The age of the person.'),
  gender: z.string().describe('The gender of the person.'),
  bmi: z.number().describe('The BMI of the person.'),
  hypertension: z.boolean().describe('Whether the person has hypertension.'),
  heart_disease: z.boolean().describe('Whether the person has heart disease.'),
  ever_married: z.boolean().describe('Whether the person has ever been married.'),
  work_type: z.string().describe('The type of work the person does.'),
  residence_type: z.string().describe('The type of residence the person lives in.'),
  avg_glucose_level: z.number().describe('The average glucose level of the person.'),
  smoking_status: z.string().describe('The smoking status of the person.'),
  prediction: z.number().describe('The stroke prediction result (0 or 1).'),
  probability: z.number().describe('The probability of stroke.'),
});

export type SuggestLifestyleChangesInput = z.infer<
  typeof SuggestLifestyleChangesInputSchema
>;

const SuggestLifestyleChangesOutputSchema = z.object({
  lifestyle_suggestions: z
    .string()
    .describe('Lifestyle suggestions to reduce stroke risk.'),
});

export type SuggestLifestyleChangesOutput = z.infer<
  typeof SuggestLifestyleChangesOutputSchema
>;

export async function suggestLifestyleChanges(
  input: SuggestLifestyleChangesInput
): Promise<SuggestLifestyleChangesOutput> {
  return suggestLifestyleChangesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLifestyleChangesPrompt',
  input: {schema: SuggestLifestyleChangesInputSchema},
  output: {schema: SuggestLifestyleChangesOutputSchema},
  prompt: `Based on the following health data and stroke risk assessment, provide lifestyle suggestions to reduce the risk of stroke.

Health Data:
- Age: {{{age}}}
- Gender: {{{gender}}}
- BMI: {{{bmi}}}
- Hypertension: {{#if hypertension}}Yes{{else}}No{{/if}}
- Heart Disease: {{#if heart_disease}}Yes{{else}}No{{/if}}
- Ever Married: {{#if ever_married}}Yes{{else}}No{{/if}}
- Work Type: {{{work_type}}}
- Residence Type: {{{residence_type}}}
- Average Glucose Level: {{{avg_glucose_level}}}
- Smoking Status: {{{smoking_status}}}

Stroke Risk Assessment:
- Prediction: {{#if prediction}}High Risk{{else}}Low Risk{{/if}}
- Probability: {{{probability}}}

Lifestyle Suggestions:`,
});

const suggestLifestyleChangesFlow = ai.defineFlow(
  {
    name: 'suggestLifestyleChangesFlow',
    inputSchema: SuggestLifestyleChangesInputSchema,
    outputSchema: SuggestLifestyleChangesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
