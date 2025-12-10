import React from 'react';
import { type FormData } from '../../types';

interface SummaryProps {
  formData: FormData;
  onChangePlan: () => void;
}

export const Summary: React.FC<SummaryProps> = ({ formData, onChangePlan }) => {
  const isYearly = formData.billingType === 'yearly';
  
  const plans = {
    arcade: { name: 'Arcade', monthlyPrice: 9, yearlyPrice: 90 },
    advanced: { name: 'Advanced', monthlyPrice: 12, yearlyPrice: 120 },
    pro: { name: 'Pro', monthlyPrice: 15, yearlyPrice: 150 }
  };

  const addons = [
    { id: 'onlineService', name: 'Online service', monthlyPrice: 1, yearlyPrice: 10 },
    { id: 'largerStorage', name: 'Larger storage', monthlyPrice: 2, yearlyPrice: 20 },
    { id: 'customizableProfile', name: 'Customizable profile', monthlyPrice: 2, yearlyPrice: 20 }
  ];

  const selectedPlan = formData.plan ? plans[formData.plan] : null;
  const planPrice = selectedPlan ? (isYearly ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice) : 0;
  
  const selectedAddons = addons.filter(addon => 
    formData.addons[addon.id as keyof FormData['addons']]
  );
  
  const addonsTotal = selectedAddons.reduce((sum, addon) => 
    sum + (isYearly ? addon.yearlyPrice : addon.monthlyPrice), 0
  );
  
  const total = planPrice + addonsTotal;

  return (
    <div>
      <h1 className="text-3xl font-bold text-[hsl(213,96%,18%)] mb-2">Finishing up</h1>
      <p className="text-gray-500 mb-8">Double-check everything looks OK before confirming.</p>
      
      <div className="bg-blue-50/50  rounded-lg max-[375px]:p-4 p-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-300">
          <div>
            <div className="font-bold text-[hsl(213,96%,18%)]">
              {selectedPlan?.name} ({isYearly ? 'Yearly' : 'Monthly'})
            </div>
            <button
              onClick={onChangePlan}
              className="text-gray-500 underline cursor-pointer hover:text-blue-600 text-sm"
            >
              Change
            </button>
          </div>
          <div className="font-bold text-blue-900">
            ${planPrice}/{isYearly ? 'yr' : 'mo'}
          </div>
        </div>
        
        {selectedAddons.length > 0 && (
          <div className="mt-4 space-y-3">
            {selectedAddons.map((addon) => (
              <div key={addon.id} className="flex items-center justify-between text-sm">
                <div className="text-gray-500 opacity-75">{addon.name}</div>
                <div className="text-blue-900">
                  +${isYearly ? addon.yearlyPrice : addon.monthlyPrice}/{isYearly ? 'yr' : 'mo'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between  max-[376px]:px-3 px-6 mt-6">
        <div className="text-gray-500 opacity-75">Total (per {isYearly ? 'year' : 'month'})</div>
        <div className="text-xl font-bold text-blue-600">
          +${total}/{isYearly ? 'yr' : 'mo'}
        </div>
      </div>
    </div>
  );
};