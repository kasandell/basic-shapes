import React from 'react';
import Knob from './knob';
import Toggle from './toggle';
import { NoiseConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';

type NoiseProps = {
  config: NoiseConfig | null
}

const NoiseModule: React.FC<NoiseProps> = ({config}: NoiseProps) => (
  <DisableableComponent disabled={config === null} >
  <div className="bg-gray-800 p-2 rounded-lg">
    <span className="text-gray-400 mb-2 block">NOISE</span>
    <div className="h-12 bg-gray-700 mb-2"></div>
    <div className="flex justify-between mb-2">
      <Toggle label="Direct Out" isOn={config?.directOut ?? false} />
      <Toggle label="Key Map" isOn={config?.keyMap ?? false} />
      <Knob label="PHASE" value={config?.phase ?? 0}/>
      <Knob label="RAND" value={config?.rand ?? 0}/>
    </div>
    <div className="flex justify-between">
      <Knob label="PITCH" value={config?.pitch ?? 0}/>
      <Knob label="PAN" value={config?.pan ?? 0}/>
      <Knob label="LEVEL" value={config?.level ?? 0}/>
    </div>
  </div>
  </DisableableComponent>
);

export default NoiseModule;