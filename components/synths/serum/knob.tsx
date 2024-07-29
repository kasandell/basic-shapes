import React from 'react';

export interface KnobProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
}


const Knob: React.FC<KnobProps> = ({ label, value = 0, min = 0, max = 100}) => {
  const radius = 16; // Radius of the knob circle
  const center = 20; // Center of the SVG
  const notchLength = 3; // Length of the notch
  const circumference = 2 * Math.PI * radius;

  // Calculate the stroke-dashoffset based on the value
  const offset = circumference - (Math.abs(((value - min) / (max-min))) * 270 / 360) * circumference;

  //const angle = (value / 100) * 270 * (Math.PI / 180) - (Math.PI / 2);
  const startAngle = (-225 * Math.PI) / 180.0;
  const angle = startAngle + (Math.abs(((value - min) / (max-min)))) * (270 * Math.PI / 180);

  // Calculate the endpoint of the arc
  const endX = center + radius * Math.cos(angle);
  const endY = center + radius * Math.sin(angle);
  const notchEndX = center + (radius + notchLength) * Math.cos(angle);
  const notchEndY = center + (radius + notchLength) * Math.sin(angle);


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
              x1={notchEndX}
              y1={notchEndY}
              x2={endX}
              y2={endY}
              className="stroke-white stroke-2"
            />
            <text
              x={center}
              y={center}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-white text-xs font-bold"
            >
              {value}
            </text>
          </svg>
          <span className="text-xs text-gray-400 mt-1">{label}</span>
        </div>
  );
};

export default Knob;