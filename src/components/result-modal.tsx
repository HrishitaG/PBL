'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, HeartCrack, ShieldCheck, Sparkles, Lightbulb } from 'lucide-react';
import type { PredictionResult } from '@/lib/definitions';
import { Separator } from './ui/separator';

export function ResultModal({
  result,
  onClose,
}: {
  result: PredictionResult | null;
  onClose: () => void;
}) {
  if (!result) return null;

  const isHighRisk = result.prediction === 1;
  const probabilityPercent = (result.probability * 100).toFixed(1);

  return (
    <Dialog open={!!result} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-center">
            Your Stroke Risk Analysis
          </DialogTitle>
          <DialogDescription className="text-center">
            Based on the information you provided.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex flex-col items-center gap-4">
          {isHighRisk ? (
            <div className="flex flex-col items-center text-destructive">
              <HeartCrack className="h-16 w-16" />
              <h3 className="text-3xl font-bold">High Risk</h3>
            </div>
          ) : (
            <div className="flex flex-col items-center text-green-600">
              <ShieldCheck className="h-16 w-16" />
              <h3 className="text-3xl font-bold">Low Risk</h3>
            </div>
          )}
          <Badge variant={isHighRisk ? 'destructive' : 'default'} className="bg-accent text-accent-foreground text-sm">
            Probability: {probabilityPercent}%
          </Badge>
        </div>
        
        <Separator className="my-4"/>

        <Accordion type="single" collapsible className="w-full" defaultValue="explanation">
          <AccordionItem value="explanation">
            <AccordionTrigger className="text-lg font-semibold">
              <Sparkles className="mr-2 h-5 w-5 text-primary" />
              AI-Powered Explanation
            </AccordionTrigger>
            <AccordionContent className="text-base whitespace-pre-line px-2">
              {result.explanation}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="suggestions">
            <AccordionTrigger className="text-lg font-semibold">
              <Lightbulb className="mr-2 h-5 w-5 text-primary" />
              Lifestyle Suggestions
            </AccordionTrigger>
            <AccordionContent className="text-base whitespace-pre-line px-2">
              {result.lifestyle_suggestions}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </DialogContent>
    </Dialog>
  );
}
