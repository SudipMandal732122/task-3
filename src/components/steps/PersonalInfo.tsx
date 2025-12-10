import React from 'react';
import { Input } from '../ui/Input';
import { type FormData, type ValidationErrors } from '../../types/index.ts';

interface PersonalInfoProps {
  formData: FormData;
  onChange: (data: Partial<FormData>) => void;
  errors: ValidationErrors;
}

export const PersonalInfo: React.FC<PersonalInfoProps> = ({ formData, onChange, errors }) => {

  const handleNameChange = (value: string) => {
    // Regex: /[0-9]/g matches any digit (0-9). Replace it with an empty string.
    const filteredValue = value.replace(/[0-9]/g, '');
    onChange({ name: filteredValue });
  };

  // 2. Allows only digits (0-9), and common phone characters (spaces, +, -).
  const handlePhoneChange = (value: string) => {
    // Regex: /[^0-9\s+-]/g matches anything that IS NOT a digit, space, plus, or hyphen.
    // Replace the disallowed characters with an empty string.
    const filteredValue = value.replace(/[^0-9\s+-]/g, '');
    onChange({ phone: filteredValue });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-[hsl(213,96%,18%)] mb-4">Personal info</h1>
      <p className="text-gray-400 font-medium mb-6 text-base">Please provide your name, email address, and phone number.</p>
      
      <Input
        label="Name"
        placeholder="e.g. Stephen King"
        value={formData.name}
        onChange={handleNameChange}
        error={errors.name}
        type="text"
        pattern="[a-zA-Z\s]*"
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
        onChange={handlePhoneChange}
        error={errors.phone}
        type="tel"
        inputMode="numeric" 
        pattern="[0-9\s+-]*"
      />
    </div>
  );
};