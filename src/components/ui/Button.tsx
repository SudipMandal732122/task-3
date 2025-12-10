import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
  currStep?:number;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  type = 'button' ,
  currStep=0
}) => {
  const baseClasses = 'px-4 py-2 rounded font-medium cursor-pointer transition-colors';
  const bgBlue= currStep===4 ? 'bg-[hsl(243,100%,62%)] hover:bg-[hsla(243,100%,62%,0.75)] ' : 'bg-[hsl(213,96%,18%)]  hover:bg-blue-900';
  const variantClasses = variant === 'primary'
    ? `text-white  ${bgBlue}`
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