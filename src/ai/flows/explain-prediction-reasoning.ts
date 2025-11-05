'use server';

/**
 * @fileOverview Explains the reasoning behind a stroke risk prediction.
 *
 * - explainPrediction - A function that takes patient data and prediction result to explain the contributing factors.
 * - ExplainPredictionInput - The input type for the explainPrediction function.
 * - ExplainPredictionOutput - The return type for the explainPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPredictionInputSchema = z.object({
  gender: z.string().describe('Patient gender (Male or Female).'),
  age: z.number().describe('Patient age in years.'),
  hypertension: z.number().describe('Whether the patient has hypertension (0 for No, 1 for Yes).'),
  heart_disease: z.number().describe('Whether the patient has heart disease (0 for No, 1 for Yes).'),
  ever_married: z.string().describe('Whether the patient is married (Yes or No).'),
  work_type: z.string().describe('Type of work the patient does.'),
  residence_type: z.string().describe('Type of residence (Urban or Rural).'),
  avg_glucose_level: z.number().describe('Average glucose level of the patient.'),
  bmi: z.number().describe('Body mass index of the patient.'),
  smoking_status: z.string().describe('Smoking status of the patient.'),
  prediction: z.number().describe('The stroke risk prediction (0 for Low Risk, 1 for High Risk).'),
  probability: z.number().describe('The probability of stroke risk.'),
});
export type ExplainPredictionInput = z.infer<typeof ExplainPredictionInputSchema>;

const ExplainPredictionOutputSchema = z.object({
  explanation: z.string().describe('Explanation of the factors contributing to the stroke risk prediction.'),
});
export type ExplainPredictionOutput = z.infer<typeof ExplainPredictionOutputSchema>;

export async function explainPrediction(input: ExplainPredictionInput): Promise<ExplainPredictionOutput> {
  return explainPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPredictionPrompt',
  input: {schema: ExplainPredictionInputSchema},
  output: {schema: ExplainPredictionOutputSchema},
  prompt: `You are an AI assistant that explains stroke risk predictions to users.

  Based on the following patient data and stroke risk prediction, explain the factors that contributed to the prediction. Focus on the most important factors and explain them in a way that is easy to understand for a non-medical professional.

  Patient Data:
  - Gender: {{{gender}}}
  - Age: {{{age}}}
  - Hypertension: {{{hypertension}}}
  - Heart Disease: {{{heart_disease}}}
  - Ever Married: {{{ever_married}}}
  - Work Type: {{{work_type}}}
  - Residence Type: {{{residence_type}}}
  - Average Glucose Level: {{{avg_glucose_level}}}
  - BMI: {{{bmi}}}
  - Smoking Status: {{{smoking_status}}}

  Prediction:
  - Prediction: {{{prediction}}} (0 for Low Risk, 1 for High Risk)
  - Probability: {{{probability}}}

  Explanation:`,
});

const explainPredictionFlow = ai.defineFlow(
  {
    name: 'explainPredictionFlow',
    inputSchema: ExplainPredictionInputSchema,
    outputSchema: ExplainPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
