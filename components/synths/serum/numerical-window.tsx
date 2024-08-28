import { ConfigurableValue } from '@/components/synths/serum/config';
import React from 'react';
import { KnobProps } from '@/components/synths/serum/knob';

export interface NumericalWindowProps {
  label: string;
  value: ConfigurableValue | number;
  min?: number;
  max?: number;
}

const isNumber = (val: any) => typeof val === "number" && val === val;
const NumericalWindow: React.FC<KnobProps> = ({ label, value = 0, min = 0, max = 100}) => {
  const windowStaticValue: number = isNumber(value) ? value as number: (value as ConfigurableValue).value;
  const env = !isNumber(value) ? (value as ConfigurableValue).envMod ?? null : null;
  const lfo = !isNumber(value) ? (value as ConfigurableValue).lfoMod ?? null : null;
  return <div className="flex flex-col h-full items-center justify-center">
    <span className="text-gray-400 font-bold text-xs">{label} {windowStaticValue}</span>
    {env ? <span className="text-xs font-bold text-gray-400 mt-1">{env.envelope.replace('_', ' ')} &#8594; {env.amount}</span> : <div />}
    {lfo ? <span className="text-xs font-bold text-gray-400 mt-1">{lfo.lfo.replace('_', ' ')} &#8594; {lfo.amount}</span> : <div />}
  </div>;
}
export default NumericalWindow;
