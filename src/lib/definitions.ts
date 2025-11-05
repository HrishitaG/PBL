import { z } from 'zod';

export const predictionFormSchema = z.object({
  gender: z.enum(['Male', 'Female', 'Other'], { required_error: 'Please select a gender.' }),
  age: z.coerce.number().min(1, 'Age must be positive.').max(120, 'Please enter a valid age.'),
  hypertension: z.enum(['1', '0'], { required_error: 'Please select an option.' }),
  heart_disease: z.enum(['1', '0'], { required_error: 'Please select an option.' }),
  ever_married: z.enum(['Yes', 'No'], { required_error: 'Please select an option.' }),
  work_type: z.enum(['Private', 'Self-employed', 'Govt_job', 'children', 'Never_worked'], {
    required_error: 'Please select a work type.',
  }),
  residence_type: z.enum(['Urban', 'Rural'], { required_error: 'Please select a residence type.' }),
  avg_glucose_level: z.coerce
    .number()
    .min(50, 'Enter a valid glucose level.')
    .max(300, 'Enter a valid glucose level.'),
  bmi: z.coerce.number().min(10, 'Enter a valid BMI.').max(100, 'Enter a valid BMI.'),
  smoking_status: z.enum(['formerly smoked', 'never smoked', 'smokes', 'Unknown'], {
    required_error: 'Please select a smoking status.',
  }),
});

export type PredictionFormType = z.infer<typeof predictionFormSchema>;

export const workTypes = ['Private', 'Self-employed', 'Govt_job', 'children', 'Never_worked'] as const;
export const smokingStatuses = ['formerly smoked', 'never smoked', 'smokes', 'Unknown'] as const;
export const residenceTypes = ['Urban', 'Rural'] as const;
export const yesNoOptions = ['Yes', 'No'] as const;
export const binaryOptions = [
  { label: 'Yes', value: '1' },
  { label: 'No', value: '0' },
] as const;
export const genderOptions = ['Male', 'Female', 'Other'] as const;

export type PredictionResult = {
  prediction: number;
  probability: number;
  explanation: string;
  lifestyle_suggestions: string;
};

export type ApiError = {
  error: string;
};
