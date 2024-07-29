import React from 'react';
import Knob from './knob';
import { OscillatorConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import WaveformForName from '@/components/synths/common/waveform-for-name';

export interface OscillatorModuleProps {
  title: string;
  config: OscillatorConfig | null
}

const OscillatorModule: React.FC<OscillatorModuleProps> = ({ title, config}: OscillatorModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="bg-gray-800 p-2 rounded-lg mb-2">
      <div className="flex justify-between mb-2">
        <span className="text-gray-400">{title}</span>
        <div className="flex">
          <span className="text-gray-400 mr-2">{config?.shape ?? ""}</span>
          <button className="bg-gray-700 px-1">{'<'}</button>
          <button className="bg-gray-700 px-1 ml-1">{'>'}</button>
        </div>
      </div>
      <div className="flex justify-between mb-2">
        <span className="text-gray-400 text-xs">OCT 0</span>
        <span className="text-gray-400 text-xs">SEMI 0</span>
        <span className="text-gray-400 text-xs">FINE 0</span>
        <span className="text-blue-400 text-xs">+</span>
      </div>
      <div className="w-full h-32 bg-gray-700 mb-2">
        <WaveformForName name={config?.shape ?? ""} />
      </div>
      <div className="flex justify-between">
        <Knob label="UNISON" value={config?.unison ?? 0} min={1} max={16} />
        <Knob label="DETUNE" value={config?.detune ?? 0} min={0.0} max={1.0} />
        <Knob label="BLEND" value={config?.blend ?? 0} min={0} max={100}/>
        <Knob label="PHASE" value={config?.phase ?? 0} min={0} max={360}/>
        <Knob label="RAND" value={config?.rand ?? 0} min={0} max={100}/>
      </div>
      <div className="flex justify-between mt-2">
        <Knob label="WT POS" value={0} />
        <div className="flex items-center">
          <span className="text-gray-400 text-xs mr-1">REMAP 1</span>
          <button className="bg-gray-700 px-1">{'<'}</button>
          <button className="bg-gray-700 px-1 ml-1">{'>'}</button>
        </div>
        <Knob label="PAN" value={config?.pan ?? 0} min={-50} max={50}/>
        <Knob label="LEVEL" value={config?.level ?? 0} min={0} max={100}/>
      </div>
    </div>
  </DisableableComponent>
)
};

export default OscillatorModule;