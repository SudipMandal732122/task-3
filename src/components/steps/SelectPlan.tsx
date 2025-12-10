import React from 'react';
import { type FormData } from '../../types';

interface SelectPlanProps {
  formData: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export const SelectPlan: React.FC<SelectPlanProps> = ({ formData, onChange }) => {
  const plans = [
    { id: 'arcade', name: 'Arcade', icon: <img src='/assets/icon-arcade.svg'/>, monthlyPrice: 9, yearlyPrice: 90 },

    { id: 'advanced', name: 'Advanced', icon: <img src='/assets/icon-advanced.svg'/>, monthlyPrice: 12, yearlyPrice: 120 },
    
    { id: 'pro', name: 'Pro', icon: <img src='/assets/icon-pro.svg'/>, monthlyPrice: 15, yearlyPrice: 150 }
  ];

  const isYearly = formData.billingType === 'yearly';

  return (
    <div>
      <h1 className="text-2xl font-bold text-[hsl(213,96%,18%)] mb-2">Select your plan</h1>
      <p className="text-gray-400 font-medium opacity-75 max-[375px]:mb-6 mb-8">You have the option of monthly or yearly billing.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => onChange({ plan: plan.id as any })}
            className={`border-[0.09rem] rounded-lg p-4 cursor-pointer transition-all hover:border-[hsl(213,96%,18%)] max-[375px]:flex max-[375px]:gap-3   ${
              formData.plan === plan.id ? 'border-[hsl(213,96%,18%)] bg-blue-50/50' : 'border-gray-300'
            }`}
          >
            <div className={` md:mb-8 `}>
              {plan.icon}
            </div>
            <div>
              <div className="font-bold text-blue-900">{plan.name}</div>
              <div className="text-gray-500 font-medium  text-sm">
                ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}/{isYearly ? 'yr' : 'mo'}
              </div>
              {isYearly && (
                <div className="text-sm font-medium text-[hsl(213,96%,18%)]  mt-1">2 months free</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50/50 rounded-lg p-4 flex items-center justify-center gap-6">
        <span className={`font-medium ${!isYearly ? 'text-[hsl(213,96%,18%)]' : 'text-gray-400'}`}>Monthly</span>
        <button
          onClick={() => onChange({ billingType: isYearly ? 'monthly' : 'yearly' })}
          className="relative w-12 h-6 bg-blue-900 rounded-full  cursor-pointer transition-colors"
        >
          <div
            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
              isYearly ? 'translate-x-7' : 'translate-x-1'
            }`}
          />
        </button>
        <span className={`font-medium ${isYearly ? 'text-[hsl(213,96%,18%)]' : 'text-gray-400'}`}>Yearly</span>
      </div>
    </div>
  );
};