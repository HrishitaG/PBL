'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Baby,
  Briefcase,
  Building,
  HeartPulse,
  Loader2,
  PersonStanding,
  Scaling,
  Stethoscope,
  Users,
  Cigarette,
  Calendar,
} from 'lucide-react';
import type { Icon as LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  predictionFormSchema,
  type PredictionFormType,
  type PredictionResult,
  type ApiError,
  genderOptions,
  binaryOptions,
  yesNoOptions,
  workTypes,
  residenceTypes,
  smokingStatuses,
} from '@/lib/definitions';
import { getPrediction } from '@/app/actions';
import { useAuth } from '@/components/auth-provider';
import { logPrediction } from '@/lib/firestore';
import { ResultModal } from './result-modal';

const formFieldIcons: Record<keyof PredictionFormType, LucideIcon> = {
  gender: PersonStanding,
  age: Calendar,
  hypertension: Stethoscope,
  heart_disease: HeartPulse,
  ever_married: Users,
  work_type: Briefcase,
  residence_type: Building,
  avg_glucose_level: HeartPulse,
  bmi: Scaling,
  smoking_status: Cigarette,
};

export function PredictionForm() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const form = useForm<PredictionFormType>({
    resolver: zodResolver(predictionFormSchema),
    defaultValues: {
      avg_glucose_level: 100,
      bmi: 25,
      age: 40,
    },
  });

  async function onSubmit(data: PredictionFormType) {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be signed in to get a prediction.',
      });
      return;
    }
    setIsLoading(true);
    setResult(null);

    try {
      const predictionResult = (await getPrediction(data)) as PredictionResult | ApiError;

      if ('error' in predictionResult) {
        toast({
          variant: 'destructive',
          title: 'Prediction Failed',
          description: predictionResult.error,
        });
        setIsLoading(false);
        return;
      }

      setResult(predictionResult);

      await logPrediction(user.uid, { ...data, ...predictionResult });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const renderIcon = (fieldName: keyof PredictionFormType) => {
    const Icon = formFieldIcons[fieldName];
    return <Icon className="mr-2 h-4 w-4 text-primary/70" />;
  };

  return (
    <>
      <ResultModal result={result} onClose={() => setResult(null)} />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Numerical Inputs */}
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('age')} Age</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 55" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="avg_glucose_level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">
                    {renderIcon('avg_glucose_level')} Average Glucose Level
                  </FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 90.5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bmi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('bmi')} BMI</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" placeholder="e.g., 28.7" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             {/* Gender Radio */}
             <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('gender')} Gender</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4 pt-2"
                    >
                      {genderOptions.map((option) => (
                        <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option} />
                          </FormControl>
                          <FormLabel className="font-normal">{option}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Binary Radio Groups */}
            <FormField
              control={form.control}
              name="hypertension"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('hypertension')} Hypertension</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4 pt-2"
                    >
                      {binaryOptions.map((option) => (
                        <FormItem key={option.value} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option.value} />
                          </FormControl>
                          <FormLabel className="font-normal">{option.label}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="heart_disease"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('heart_disease')} Heart Disease</FormLabel>
                   <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4 pt-2"
                    >
                      {binaryOptions.map((option) => (
                        <FormItem key={option.value} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option.value} />
                          </FormControl>
                          <FormLabel className="font-normal">{option.label}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ever_married"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('ever_married')} Ever Married</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4 pt-2"
                    >
                      {yesNoOptions.map((option) => (
                        <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option} />
                          </FormControl>
                          <FormLabel className="font-normal">{option}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="residence_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('residence_type')} Residence Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center space-x-4 pt-2"
                    >
                      {residenceTypes.map((option) => (
                        <FormItem key={option} className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value={option} />
                          </FormControl>
                          <FormLabel className="font-normal">{option}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Selects */}
            <FormField
              control={form.control}
              name="work_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('work_type')} Work Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a work type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {workTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type.replace('_', ' ')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="smoking_status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center">{renderIcon('smoking_status')} Smoking Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a smoking status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {smokingStatuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full text-lg py-6">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Get Prediction'
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
