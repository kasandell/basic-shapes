import React, { ReactNode } from 'react';

/*
const DisableableComponent = ({ children, disabled, ...props }: { children: ReactNode, disabled: boolean }) => {
  return (
    <div {...props} className="w-full h-auto relative">
      {children}
      {disabled && (
        <div className="absolute inset-0 bg-gray-500 bg-opacity-50 z-10" />
      )}
    </div>
  );
};

export default DisableableComponent;
*/
const DisableableComponent = ({ children, disabled, ...props}: {children: ReactNode, disabled: boolean}) => {
  return (
    <div {...props}>
      <div className="w-full h-auto relative">
        {children}
        {disabled && (
          <div className="absolute inset-0 bg-gray-500 bg-opacity-50 z-10" />
        )}
      </div>
    </div>
  );
};

export default DisableableComponent;
