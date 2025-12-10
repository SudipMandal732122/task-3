import React from 'react';

export const ThankYou: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16">
      
        <img className=' mb-6 h-15 w-15' src="/assets/icon-thank-you.svg"/>
      
      
      
      <h1 className="text-3xl font-bold text-[hsl(213,96%,18%)] mb-4">Thank you!</h1>
      <p className="text-gray-400 max-w-md">
        Thanks for confirming your subscription! We hope you have fun using our platform. 
        If you ever need support, please feel free to email us at support@loremgaming.com.
      </p>
    </div>
  );
};
