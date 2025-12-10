import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  isMobile?: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, isMobile = false }) => {
  const steps = [
    { number: 1, label: 'YOUR INFO' },
    { number: 2, label: 'SELECT PLAN' },
    { number: 3, label: 'ADD-ONS' },
    { number: 4, label: 'SUMMARY' }
  ];

  const totalSteps = steps.length;
  // --- Logic for highlighting the step ---
  const getHighlightClass = (stepNumber: number) => {
    // 1. Is the current step the one we are on? (e.g., currentStep=3, stepNumber=3)
    const isActive = currentStep === stepNumber;
    
    // 2. Are we past the last step, and is this step the final one? 
    // This is true when currentStep=5 and stepNumber=4
    const isFinalActive = currentStep > totalSteps && stepNumber === totalSteps;

    // Combine the conditions: highlight if isActive OR isFinalActive
    const shouldHighlight = isActive || isFinalActive;

    return shouldHighlight
      ? 'bg-[hsl(206,94%,87%)] text-[hsl(213,96%,18%)] border-0'
      : 'bg-transparent text-white border-[1.5px] border-white';
  };


  if (isMobile) {
    return (
      <div className="flex justify-center gap-5 py-8">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl font-medium ${
            getHighlightClass(step.number)}`}
          >
            {step.number}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {steps.map((step) => (
        <div key={step.number} className="flex items-center gap-4">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold  transition-colors ${
            getHighlightClass(step.number)}`}
          >
            {step.number}
          </div>
          <div className="text-white">
            <div className="text-xs text-blue-200">STEP {step.number}</div>
            <div className="font-bold text-sm">{step.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};