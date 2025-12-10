import React from 'react';
import {type FormData } from '../../types';

interface AddOnsProps {
  formData: FormData;
  onChange: (data: Partial<FormData>) => void;
}

export const AddOns: React.FC<AddOnsProps> = ({ formData, onChange }) => {
  const isYearly = formData.billingType === 'yearly';
  
  const addons = [
    { id: 'onlineService', name: 'Online service', description: 'Access to multiplayer games', monthlyPrice: 1, yearlyPrice: 10 },
    { id: 'largerStorage', name: 'Larger storage', description: 'Extra 1TB of cloud save', monthlyPrice: 2, yearlyPrice: 20 },
    { id: 'customizableProfile', name: 'Customizable profile', description: 'Custom theme on your profile', monthlyPrice: 2, yearlyPrice: 20 }
  ];

  const toggleAddon = (addonId: keyof FormData['addons']) => {
    onChange({
      addons: {
        ...formData.addons,
        [addonId]: !formData.addons[addonId]
      }
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[hsl(213,96%,18%)] mb-2">Pick add-ons</h1>
      <p className="text-gray-500 mb-8">Add-ons help enhance your gaming experience.</p>
      
      <div className="space-y-4">
        {addons.map((addon) => (
          <div
            key={addon.id}
            onClick={() => toggleAddon(addon.id as keyof FormData['addons'])}
            className={`border-[0.085rem] rounded-lg p-4 flex items-center gap-4 cursor-pointer transition-all hover:border-[hsl(213,96%,18%)] ${
              formData.addons[addon.id as keyof FormData['addons']] ? 'border-[hsl(213,96%,18%)] bg-blue-50/50' : 'border-gray-300'
            }`}
          >
            <div className="flex items-center justify-center">
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                formData.addons[addon.id as keyof FormData['addons']] ? 'bg-blue-600 border-blue-700' : 'border-gray-300'
              }`}>
                {formData.addons[addon.id as keyof FormData['addons']] && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-bold text-[hsl(213,96%,18%)]">{addon.name}</div>
              <div className="text-sm text-gray-500">{addon.description}</div>
            </div>
            <div className="text-blue-700 opacity-50 font-medium">
              +${isYearly ? addon.yearlyPrice : addon.monthlyPrice}/{isYearly ? 'yr' : 'mo'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};