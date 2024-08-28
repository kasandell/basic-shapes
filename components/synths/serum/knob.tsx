import React from 'react';
import { ConfigurableValue } from '@/components/synths/serum/config';

export interface KnobProps {
  label: string;
  value: ConfigurableValue | number;
  min?: number;
  max?: number;
}

const isNumber = (val: any) => typeof val === "number" && val === val;



// TODO: envs apply differently. env goes full range on either side of set value, env 2/3 are on one side or other
const Knob: React.FC<KnobProps> = ({ label, value = 0, min = 0, max = 100}) => {
  const radius = 16; // Radius of the knob circle
  const center = 20; // Center of the SVG
  const notchLength = 2; // Length of the notch
  const outerNotchLength = 4; // Length of the outer blue accent
  const circumference = 2 * Math.PI * radius;
  const knobStaticValue: number = isNumber(value) ? value as number: (value as ConfigurableValue).value;
  const env = !isNumber(value) ? (value as ConfigurableValue).envMod ?? null : null;
  const lfo = !isNumber(value) ? (value as ConfigurableValue).lfoMod ?? null : null;
  const partialCircumference = circumference * 270 / 360; // knob only uses 3/4 available space

  // should knobs be logarithmic?
  var offset = circumference;
  const mod_amount = env ? env.amount : lfo ? lfo.amount : null;
  if (mod_amount) {
    const range = Math.abs(max - min);
    const pctThrough = (Math.abs(knobStaticValue) / range);
    const scaledAmount = mod_amount / 100;
    var amtBlueLine = 0;
    if (mod_amount < 0) {
      var maxAngle = Math.min(pctThrough, -scaledAmount);
      amtBlueLine = partialCircumference * maxAngle;
      offset += amtBlueLine;
    } else {
      var maxAngle = - Math.min(1 - pctThrough, pctThrough + scaledAmount);
      amtBlueLine = partialCircumference * maxAngle;
      offset += amtBlueLine;
    }
  }

  // Calculate the stroke-dashoffset based on the value


  //const angle = (value / 100) * 270 * (Math.PI / 180) - (Math.PI / 2);
  const startAngle = (-225 * Math.PI) / 180.0;
  const angle = startAngle + (Math.abs(((knobStaticValue - min) / (max-min)))) * (270 * Math.PI / 180);
  const angleDeg = angle * 180 / Math.PI;

  // Calculate the endpoint of the arc
  const endX = center + radius * Math.cos(angle);
  const endY = center + radius * Math.sin(angle);
  const notchEndX = center + (radius + notchLength) * Math.cos(angle);
  const notchEndY = center + (radius + notchLength) * Math.sin(angle);
  const blueNotchEndX = center + (radius + outerNotchLength) * Math.cos(angle);
  const blueNotchEndY = center + (radius + outerNotchLength) * Math.sin(angle);


  return (
    <div className="flex flex-col items-center">
      <svg width="40" height="40" className="relative">
        <circle
          cx={center}
          cy={center}
          r={radius+4}
          className="fill-gray-900"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          className="fill-gray-700"
        />
        {env ? (<circle
          cx={center}
          cy={center}
          r={radius}
          className="fill-none stroke-blue-500 stroke-2"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(${angleDeg} ${center} ${center})`} // Start the stroke at the top
        />) : (
          <line
            x1={notchEndX}
            y1={notchEndY}
            x2={blueNotchEndX}
            y2={blueNotchEndY}
            className="stroke-blue-500 stroke-2"
          />
        )}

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
          {knobStaticValue}
        </text>
      </svg>
      {env ? <span className="text-xs font-bold text-gray-400 mt-1">{env.envelope.replace('_', ' ')} &#8594; {env.amount}</span> :
        <div />}
      {lfo ? <span className="text-xs font-bold text-gray-400 mt-1">{lfo.lfo.replace('_', ' ')} &#8594; {lfo.amount}</span> : <div />}
      <span className="text-xs text-gray-400 mt-1">{label}</span>
    </div>
  );
};

export default Knob;
