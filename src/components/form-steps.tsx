import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface FormStepsProps {
  currentStep: number;
  steps: string[];
}

export function FormSteps({ currentStep, steps }: FormStepsProps) {
  return (
    <div className="flex items-center justify-center w-full mt-8 mb-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;
        return (
          <div key={step} className="flex items-center w-full">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ring-4 ring-offset-background",
                  isActive
                    ? "bg-primary text-primary-foreground ring-primary/30"
                    : isCompleted
                    ? "bg-accent text-accent-foreground ring-accent/30"
                    : "bg-secondary text-secondary-foreground ring-secondary",
                  "ring-offset-4"
                )}
              >
                {isCompleted ? <Check className="w-6 h-6" /> : stepNumber}
              </div>
              <p className={cn("mt-2 text-sm text-center font-medium", isActive || isCompleted ? "text-foreground" : "text-muted-foreground")}>{step}</p>
            </div>

            {stepNumber < steps.length && (
              <div className={cn(
                  "flex-1 h-1 mx-4 transition-all duration-300",
                  isCompleted ? "bg-accent" : "bg-secondary"
                )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
