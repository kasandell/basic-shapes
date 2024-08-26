import React from 'react';
import Knob from './knob';
import { ChorusEffect, DistortionEffect, OscillatorConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import WaveformForName from '@/components/synths/common/waveform-for-name';
import NumericalWindow from '@/components/synths/serum/numerical-window';
import { translateRate } from '@/utils/synth/display-helpers';
import Toggle from '@/components/synths/serum/toggle';

export interface DistortionModuleProps {
  config: DistortionEffect | null
}

const DistortionModule: React.FC<DistortionModuleProps> = ({config}: DistortionModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p>Distortion</p>
      <p>{config?.type.replace("_", " ") ?? "TUBE"}</p>
      <div className="flex flex-col space-y-0.5">
        <Toggle label={"OFF"} isOn={config?.filter == 'OFF' ?? false}/>
        <Toggle label={"PRE"} isOn={config?.filter == 'PRE' ?? false}/>
        <Toggle label={"POST"} isOn={config?.filter == 'POST' ?? false}/>

      </div>

      <NumericalWindow label={"F"} value={config?.cutoff ?? 0} />
      <NumericalWindow label={"Q"} value={config?.resonance ?? 0} />
      <Knob label="DRIVE" value={config?.drive ?? 0} min={0} max={100} />
      <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />


    </div>
  </DisableableComponent>
)
};

export default DistortionModule;
