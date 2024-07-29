import React from 'react';
import Knob from './knob';
import Toggle from './toggle';
import { SubConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';

type SubProps = {
  config: SubConfig | null
}

const SubModule: React.FC<SubProps> = ({config}: SubProps) => {
  return (
    <DisableableComponent disabled={config === null}>
      <div className="bg-gray-800 p-2 rounded-lg mb-2">
        <div className="flex justify-between mb-2">
          <span className="text-gray-400">SUB</span>
          <Toggle label="DIRECT OUT" isOn={config?.directOut ?? false} />
        </div>
        <div className="h-12 bg-gray-700 mb-2"></div>
        <div className="flex justify-between">
          <Knob label="OCTAVE" value={config?.octave ?? 0} />
          <Knob label="PAN" value={config?.pan ?? 0} />
          <Knob label="LEVEL" value={config?.level ?? 0} />
        </div>
      </div>
    </DisableableComponent>
  );
};

export default SubModule;