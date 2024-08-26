import React from 'react';
import Knob from './knob';
import {
  ChorusEffect,
  DistortionEffect,
  EqualizerEffect, FlangerEffect,
  OscillatorConfig,
  PhaserEffect, ReverbEffect
} from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import WaveformForName from '@/components/synths/common/waveform-for-name';
import NumericalWindow from '@/components/synths/serum/numerical-window';
import { translateRate } from '@/utils/synth/display-helpers';
import Toggle from '@/components/synths/serum/toggle';

export interface ReverbModuleProps {
  config: ReverbEffect | null
}

const ReverbModule: React.FC<ReverbModuleProps> = ({config}: ReverbModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p className="w-1/4">Reverb</p>
      <div className="w-3/4 flex flex-row justify-between items-center">
        <div className="flex flex-col space-y-0.5">
          <Toggle label={"PLATE"} isOn={config?.type == 'PLATE' ?? true}/>
          <Toggle label={"HALL"} isOn={config?.type == 'HALL' ?? false}/>
        </div>
        <Knob label="SIZE" value={config?.size ?? 0} min={0} max={100} />
        <Knob label="PRE-DELAY" value={config?.preDelay ?? 0} min={0} max={250} />
        <Knob label="LOW CUT" value={config?.lowCut ?? 0} min={0} max={100} />
        <Knob label="HI CUT" value={config?.highCut ?? 0} min={0} max={100} />
        <Knob label="DAMP" value={config?.damp ?? 0} min={0} max={100} />
        <Knob label="WIDTH" value={config?.width ?? 0} min={0} max={100} />
        <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />
      </div>
    </div>
  </DisableableComponent>
  )
};

export default ReverbModule;
