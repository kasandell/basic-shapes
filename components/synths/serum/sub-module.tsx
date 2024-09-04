import React from 'react';
import Knob from './knob';
import Toggle from './toggle';
import { SubConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import WaveformForName from '@/components/synths/common/waveform-for-name';

type SubProps = {
  config: SubConfig | null
}

const SubModule: React.FC<SubProps> = ({config}: SubProps) => {
  return (
    <DisableableComponent disabled={config === null}>
      <div className="bg-gray-800 p-2 rounded-lg mb-2">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400">SUB</span>
          <span className="text-zinc-400 mr-2 font-bold">{config?.shape ?? ""}</span>
          <Toggle label="DIRECT OUT" isOn={config?.directOut ?? false} />
        </div>
        <div className="h-12 bg-gray-700 mb-2">
        <WaveformForName name={config?.shape ?? ""} />
        </div>
        <div className="flex justify-between">
          <Knob label="OCTAVE" value={config?.octave ?? 0} min={-4} max={4}/>
          <Knob label="PAN" value={config?.pan ?? 0} min={-50} max={50}/>
          <Knob label="LEVEL" value={config?.level ?? 0} min={0} max={100}/>
        </div>
      </div>
    </DisableableComponent>
  );
};

export default SubModule;
