import React from 'react';
import Knob from '../knob';
import {
  PhaserEffect
} from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import { translateRate } from '@/utils/synth/display-helpers';

export interface PhaserModuleProps {
  config: PhaserEffect | null
}

const PhaserModule: React.FC<PhaserModuleProps> = ({config}: PhaserModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p className="min-w-36 bg-green-500 p-2 text-black uppercase font-bold">Phaser</p>
      <div className="w-3/4 flex flex-row justify-between items-center">
        <p>Rate: {translateRate(config?.rate ?? '1_BAR')}</p>
        <Knob label="DEPTH" value={config?.depth ?? 0} min={0} max={100} />
        <Knob label="FREQ" value={config?.frequency ?? 0} min={20} max={18000} />
        <Knob label="FEED" value={config?.feedback ?? 0} min={0} max={100} />
        <Knob label="PHASE" value={config?.phase ?? 0} min={0} max={360} />
        <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />
      </div>
    </div>
  </DisableableComponent>
  )
};

export default PhaserModule;
