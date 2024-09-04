import React from 'react';
import Knob from '../knob';
import { ChorusEffect } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import { translateRate } from '@/utils/synth/display-helpers';

export interface ChorusModuleProps {
  config: ChorusEffect | null
}

const ChorusModule: React.FC<ChorusModuleProps> = ({config}: ChorusModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p className="min-w-36 bg-sky-500 p-2 text-black uppercase font-bold">Chorus</p>
      {config?.rate ? <p>Rate: {translateRate(config?.rate)}</p> : <div />}
      <Knob label="DELAY 1" value={config?.delay1 ?? 0} min={0} max={20} />
      <Knob label="DELAY 2" value={config?.delay2 ?? 0} min={0} max={20} />
      <Knob label="DEPTH" value={config?.depth ?? 0} min={0} max={26} />
      <Knob label="FEED" value={config?.feed ?? 0} min={0} max={95} />
      <Knob label={config?.filter.shape ?? 'LOW'} value={config?.filter.cutoff ?? 0} min={0} max={1000} />
      <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />


    </div>
  </DisableableComponent>
)
};

export default ChorusModule;
