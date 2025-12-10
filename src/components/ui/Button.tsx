import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  type = 'button' 
}) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium cursor-pointer transition-colors';
  const variantClasses = variant === 'primary'
    ? 'bg-blue-900 text-white hover:bg-blue-800'
    : 'text-gray-500 hover:text-[hsl(213,96%,18%)]';
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses}`}
    >
      {children}
    </button>
  );
};