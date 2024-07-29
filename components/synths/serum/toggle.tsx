import React from 'react';



export interface ToggleProps {
  label: string;
  isOn: boolean;
}

export default async function Toggle({ label, isOn }: ToggleProps){
  return (
    <div className="flex items-center">
      <div className={`w-4 h-4 ${isOn ? 'bg-blue-500' : 'bg-gray-700'} flex items-center justify-center`}>
        {isOn && <div className="w-2 h-2 bg-white"></div>}
      </div>
      <span className="text-xs text-gray-400 ml-1">{label}</span>
    </div>
  );
};