import React from 'react';
import Knob from '../knob';
import { CompressorEffect } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import Toggle from '@/components/synths/serum/toggle';

export interface CompressorModuleProps {
  config: CompressorEffect | null
}

const CompressorModule: React.FC<CompressorModuleProps> = ({config}: CompressorModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p className="min-w-36 bg-amber-900 p-2 text-black uppercase font-bold">Compressor</p>
      <Knob label="THRESH" value={config?.mix ?? 0} min={-120} max={0} />
      <p>Ratio {config?.ratio ?? 4}:1</p>
      <Knob label="ATTACK" value={config?.attack ?? 0} min={0} max={1000} />
      <Knob label="RELEASE" value={config?.release ?? 0} min={0} max={1000} />
      <Knob label="GAIN" value={config?.gain ?? 0} min={0} max={30} />
      <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />
      <Toggle label={"MUTLIBAND"} isOn={config?.type == 'MULTI_BAND' ?? false}/>
    </div>
  </DisableableComponent>
)
};

export default CompressorModule;
