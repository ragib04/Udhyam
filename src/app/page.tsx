"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FormStep1 } from "@/components/form-step-1";
import { FormStep2 } from "@/components/form-step-2";
import { FormSteps } from "@/components/form-steps";
import { UdyamLogo } from "@/components/udyam-logo";
import type { Step1Data, Step2Data } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { PartyPopper } from "lucide-react";

type FormData = Step1Data & Step2Data;

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({});

  const steps = ["Validation", "Application Form"];

  const handleStep1Next = (data: Step1Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Next = (data: Step2Data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setCurrentStep(3); // Go to success screen
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };
  
  const handleReset = () => {
    setFormData({});
    setCurrentStep(1);
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 selection:bg-primary/20">
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex justify-center mb-6">
          <UdyamLogo />
        </div>
        
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center font-headline">
              Udyam Registration Form
            </CardTitle>
            <CardDescription className="text-center">
              A simplified replica for Aadhaar and PAN based registration.
            </CardDescription>
            {currentStep <= 2 && (
               <FormSteps currentStep={currentStep} steps={steps} />
            )}
          </CardHeader>

          {currentStep === 1 && (
            <FormStep1
              onNext={handleStep1Next}
              formData={formData}
            />
          )}

          {currentStep === 2 && (
            <FormStep2
              onNext={handleStep2Next}
              onBack={handleBack}
              formData={formData}
            />
          )}

          {currentStep === 3 && (
            <div className="flex flex-col items-center justify-center p-10 text-center">
              <PartyPopper className="w-16 h-16 text-accent mb-4" />
              <h2 className="text-2xl font-bold mb-2 font-headline">Application Submitted!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for submitting your application. This is a demo and your data has not been saved.
              </p>
              <Button onClick={handleReset}>Start New Application</Button>
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}
