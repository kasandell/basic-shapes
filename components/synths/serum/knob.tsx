import React from 'react';

export interface KnobProps {
  label: string;
  value: number;
}


const Knob: React.FC<KnobProps> = ({ label, value = 0 }) => {
  const radius = 16; // Radius of the knob circle
  const center = 20; // Center of the SVG
  const circumference = 2 * Math.PI * radius;
  
  // Calculate the stroke-dashoffset based on the value
  const offset = circumference - ((value / 100) * 270 / 360) * circumference;

  //const angle = (value / 100) * 270 * (Math.PI / 180) - (Math.PI / 2);
  const startAngle = (-225 * Math.PI) / 180.0;
  const angle = startAngle + ((value / 100)) * (270 * Math.PI / 180);

  // Calculate the endpoint of the arc
  const endX = center + radius * Math.cos(angle);
  const endY = center + radius * Math.sin(angle);

  return (
    <div className="flex flex-col items-center">
      <svg width="40" height="40" className="relative">
        <circle 
          cx={center} 
          cy={center} 
          r={radius} 
          className="fill-gray-700"
        />
        <circle 
          cx={center} 
          cy={center} 
          r={radius} 
          className="fill-none stroke-blue-500 stroke-2"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-225 ${center} ${center})`} // Start the stroke at the top
        />
        <line 
          x1={center} 
          y1={center} 
          x2={endX} 
          y2={endY} 
          className="stroke-white stroke-2"
        />
      </svg>
      <span className="text-xs text-gray-400 mt-1">{label}</span>
    </div>
  );
};

export default Knob;