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

  if (isMobile) {
    return (
      <div className="flex justify-center gap-5 py-8">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl font-medium transition-colors ${
              currentStep === step.number
                ? 'bg-[hsl(206,94%,87%)]   text-[hsl(213,96%,18%)] border-0'
                : 'bg-transparent text-white border-2   border-white'
            }`}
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
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
              currentStep === step.number
                ? 'bg-blue-300 text-blue-900 border-blue-300'
                : 'bg-transparent text-white border-white'
            }`}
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