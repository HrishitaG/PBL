'use server';

import { predictionFormSchema, type PredictionFormType } from '@/lib/definitions';
import { explainPrediction } from '@/ai/flows/explain-prediction-reasoning';
import { suggestLifestyleChanges } from '@/ai/flows/suggest-lifestyle-changes';

// A mock function to simulate a machine learning model prediction
function predictStroke(data: PredictionFormType): { prediction: 0 | 1; probability: number } {
  let score = 0;
  if (data.age > 65) score += 0.3;
  else if (data.age > 55) score += 0.2;
  
  if (data.hypertension === '1') score += 0.25;
  if (data.heart_disease === '1') score += 0.25;
  
  if (data.bmi > 30) score += 0.15;
  else if (data.bmi > 25) score += 0.05;
  
  if (data.avg_glucose_level > 126) score += 0.15;
  
  if (data.smoking_status === 'smokes') score += 0.1;
  if (data.smoking_status === 'formerly smoked') score += 0.05;

  const probability = Math.min(score, 0.95);
  const prediction = probability > 0.4 ? 1 : 0;

  return { prediction, probability };
}

export async function getPrediction(formData: PredictionFormType) {
  const validatedData = predictionFormSchema.parse(formData);

  const { prediction, probability } = predictStroke(validatedData);

  const aiInput = {
    ...validatedData,
    age: Number(validatedData.age),
    bmi: Number(validatedData.bmi),
    avg_glucose_level: Number(validatedData.avg_glucose_level),
    hypertension: Number(validatedData.hypertension),
    heart_disease: Number(validatedData.heart_disease),
    prediction,
    probability,
  };

  try {
    // Run AI flows in parallel for efficiency
    const [explanationResult, suggestionsResult] = await Promise.all([
      explainPrediction(aiInput),
      suggestLifestyleChanges(aiInput),
    ]);

    return {
      prediction,
      probability,
      explanation: explanationResult.explanation,
      lifestyle_suggestions: suggestionsResult.lifestyle_suggestions,
    };
  } catch (error) {
    console.error('AI flow failed:', error);
    return {
      error: 'Failed to get AI-powered insights. Please try again later.',
    };
  }
}
