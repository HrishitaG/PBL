import { PredictionForm } from '@/components/prediction-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { HeartPulse } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background">
      <header className="w-full border-b border-border/40 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex items-center gap-3 p-4">
          <HeartPulse className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">
            StrokeGuard
          </h1>
        </div>
      </header>
      <main className="flex w-full flex-1 flex-col items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-3xl shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">
              AI-Powered Stroke Risk Assessment
            </CardTitle>
            <CardDescription className="text-base">
              Fill out the form below to get your personalized risk analysis.
              <br />
              <span className="text-xs">
                This is an informational tool and not a substitute for professional medical advice.
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PredictionForm />
          </CardContent>
        </Card>
      </main>
      <footer className="w-full p-4 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} StrokeGuard. All rights reserved.</p>
      </footer>
    </div>
  );
}
