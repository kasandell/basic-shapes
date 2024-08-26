import React from 'react';

export interface ToggleProps {
  label: string;
  isOn: boolean;
}

const Toggle = ({ label, isOn }: ToggleProps) =>{
  return (
    <div className="flex items-center">
      <div className={`w-4 h-4 ${isOn ? 'bg-blue-500 border border-blue-900' : 'bg-gray-700'} flex items-center justify-center`}>
        {isOn && <div className="w-3 h-3 border border-white"></div>}
        {!isOn && <div className="w-3 h-3 bg-gray-800"></div>}
      </div>
      <span className="text-xs text-gray-400 ml-1">{label}</span>
    </div>
  );
};

export default Toggle;
