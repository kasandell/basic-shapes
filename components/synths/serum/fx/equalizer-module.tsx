import React from 'react';
import Knob from '../knob';
import { EqualizerEffect } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';

export interface EqualizerModuleProps {
  config: EqualizerEffect | null
}

const EqualizerModule: React.FC<EqualizerModuleProps> = ({config}: EqualizerModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p className="min-w-36 bg-zinc-200 p-2 text-black uppercase font-bold">Equalizer</p>
      <div className="w-3/4 flex flex-row justify-between items-center">
        <p>Low: {config?.lowType}</p>
        <Knob label="FREQ" value={config?.lowCutoff ?? 0} min={0} max={22000} />
        <Knob label="Q" value={config?.lowResonance ?? 0} min={0} max={100} />
        <Knob label="GAIN" value={config?.lowGain ?? 0} min={-24} max={24} />
        <p>High: {config?.highType}</p>
        <Knob label="FREQ" value={config?.highCutoff ?? 0} min={0} max={22000} />
        <Knob label="Q" value={config?.highResonance ?? 0} min={0} max={100} />
        <Knob label="GAIN" value={config?.highGain ?? 0} min={-24} max={24} />
      </div>
    </div>
  </DisableableComponent>
  )
};

export default EqualizerModule;
