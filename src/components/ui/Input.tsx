import React from 'react';

interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  pattern?: string;
 
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  error, 
  type = 'text' ,
  inputMode, 
  pattern
}) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <label className="text-[hsl(213,96%,18%)] font-normal text-normal">{label}</label>
        {error && <span className="text-[hsl(354,84%,57%)] text-sm font-semibold">{error}</span>}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        inputMode={inputMode}
        pattern={pattern}
        className={`w-full px-4 py-3 border placeholder:text-gray-400 text-[hsl(213,96%,18%)] rounded-lg font-medium focus:outline-none focus:ring focus:ring-[hsl(243,100%,62%)] cursor-pointer ${
          error ? 'border-[hsl(354,84%,57%)]' : 'border-gray-300'
        }`} 
      />
    </div>
  );
};