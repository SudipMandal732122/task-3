import React from 'react';
import { StepIndicator } from './StepIndicator';

interface SidebarProps {
  currentStep: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentStep }) => {
  return (
    <div className="max-[375px]:hidden lg:block w-full h-full min-[376px]:bg-[url('/assets/bg-sidebar-desktop.svg')]  bg-cover rounded-xl p-8 relative overflow-hidden">
     
      
      <div className="relative z-10">
        <StepIndicator currentStep={currentStep} />
      </div>
    </div>
  );
};