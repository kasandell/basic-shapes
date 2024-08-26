import React, { ReactNode } from 'react';

const DisableableComponent = ({ children, disabled }: {children: ReactNode, disabled: boolean}) => {
  return (
    <div className="w-full h-fit relative">
      {children}
      {disabled && (
        <div className="absolute inset-0 bg-gray-500 bg-opacity-50 z-10" />
      )}
    </div>
  );
};

export default DisableableComponent;
