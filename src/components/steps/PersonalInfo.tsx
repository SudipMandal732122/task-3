import React from 'react';
import { Input } from '../ui/Input';
import { type FormData, type ValidationErrors } from '../../types/index.ts';

interface PersonalInfoProps {
  formData: FormData;
  onChange: (data: Partial<FormData>) => void;
  errors: ValidationErrors;
}

export const PersonalInfo: React.FC<PersonalInfoProps> = ({ formData, onChange, errors }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-[hsl(213,96%,18%)] mb-4">Personal info</h1>
      <p className="text-gray-400 font-medium mb-6 text-base">Please provide your name, email address, and phone number.</p>
      
      <Input
        label="Name"
        placeholder="e.g. Stephen King"
        value={formData.name}
        onChange={(value) => onChange({ name: value })}
        error={errors.name}
      />
      
      <Input
        label="Email Address"
        placeholder="e.g. stephenking@lorem.com"
        value={formData.email}
        onChange={(value) => onChange({ email: value })}
        error={errors.email}
        type="email"
      />
      
      <Input
        label="Phone Number"
        placeholder="e.g. +1 234 567 890"
        value={formData.phone}
        onChange={(value) => onChange({ phone: value })}
        error={errors.phone}
        type="tel"
      />
    </div>
  );
};