import React, { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { StepIndicator } from '../components/layout/StepIndicator';
import { Button } from '../components/ui/Button';
import { PersonalInfo } from '../components/steps/PersonalInfo';
import { SelectPlan } from '../components/steps/SelectPlan';
import { AddOns } from '../components/steps/AddOns';
import { Summary } from '../components/steps/Summary';
import { ThankYou } from '../components/steps/ThankYou';
import { type FormData, type ValidationErrors } from '../types';
import { validateEmail, validateName, validatePhoneNumber } from '../utils/validation';

const LandingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    plan: null,
    billingType: 'monthly',
    addons: {
      onlineService: false,
      largerStorage: false,
      customizableProfile: false
    }
  });
  const [errors, setErrors] = useState<ValidationErrors>({});

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const validateStep1 = (): boolean => {

    const newErrors: ValidationErrors = {};
    
    // ----------------------------------------
    // NAME VALIDATION CHANGES
    // ----------------------------------------
    if (!formData.name.trim()) {
      newErrors.name = 'This field is required';
    } else if (!validateName(formData.name)) {
      // New validation check
      newErrors.name = 'Only alphabetic characters and spaces are allowed';
    }
    
    // ----------------------------------------
    // EMAIL VALIDATION (No change needed)
    // ----------------------------------------
    if (!formData.email.trim()) {
      newErrors.email = 'This field is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    // ----------------------------------------
    // PHONE VALIDATION CHANGES
    // ----------------------------------------
    if (!formData.phone.trim()) {
      newErrors.phone = 'This field is required';
    } else if (!validatePhoneNumber(formData.phone)) {
      // New validation check
      newErrors.phone = 'Please enter a valid phone number (digits only, 10-15)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleNext = () => {
    if (currentStep === 1) {
      if (!validateStep1()) return;
    }
    
    if (currentStep === 2 && !formData.plan) {
      return;
    }
    
    if (currentStep < 6) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleConfirm = () => {
    setCurrentStep(5);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfo formData={formData} onChange={updateFormData} errors={errors} />;
      case 2:
        return <SelectPlan formData={formData} onChange={updateFormData} />;
      case 3:
        return <AddOns formData={formData} onChange={updateFormData} />;
      case 4:
        return <Summary formData={formData} onChangePlan={() => setCurrentStep(2)} />;
      case 5:
        return <ThankYou />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center min-[376px]:py-20">
      <div className="w-4xl min-[376px]:bg-white  rounded-xl  p-4 min-[376px]:p-4">
        <div className="flex  flex-col min-[376px]:flex-row min-[376px]:flex-nowrap gap-6 min-[376px]:gap-8">

          {/* Mobile Step Indicator */}
          <div className="min-[376px]:hidden  
            bg-[url('/assets/bg-sidebar-mobile.svg')]  bg-cover w-full h-1/3   absolute top-0 left-0 right-0  overflow-hidden">
           
            <StepIndicator currentStep={currentStep} isMobile={true} />
          </div>

          {/* Sidebar - Desktop Only */}
          <div className="max-[375px]:hidden lg:block w-72 flex-shrink-0">
            <Sidebar currentStep={currentStep} />
          </div>

          {/* Main Content */}
          <div className="flex-1 flex min-[376px]:gap-4  flex-col min-[376px]:px-6 min-[376px]:pt-2  min-h-[100px]">
            <div className="flex-1 max-[375px]:mt-24    
              max-[375px]:rounded-xl max-[375px]:p-7  max-[375px]:bg-white max-[375px]:z-25 max-[375px]:mb-[9rem]   min-[376px]:p-8">
              {renderStep()}
            </div>

            {/* Navigation Buttons */}
            {currentStep < 5 && (
              <div className="flex justify-between max-[375px]:bg-white max-[375px]:relative max-[375px]:-m-4   max-[375px]:inset-x-0 max-[375px]:bottom-0 items-center p-4 
                min-[376px]:pr-8 ">
                {currentStep > 1 ? (
                  <Button variant="secondary" onClick={handleBack}>
                    Go Back
                  </Button>
                ) : (
                  <div></div>
                )}
                
                {currentStep === 4 ? (
                  <Button currStep={4} onClick={handleConfirm}>
                    Confirm
                  </Button>
                ) : (
                  <Button onClick={handleNext}>
                    Next Step
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;