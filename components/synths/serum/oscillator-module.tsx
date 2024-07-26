import React from 'react';
import Knob from './knob';

export interface OscillatorModuleProps {
  title: string;
  wavetable: string;
}

const OscillatorModule: React.FC<OscillatorModuleProps> = ({ title, wavetable }) => (
  <div className="bg-gray-800 p-2 rounded-lg mb-2">
    <div className="flex justify-between mb-2">
      <span className="text-gray-400">{title}</span>
      <div className="flex">
        <span className="text-gray-400 mr-2">{wavetable}</span>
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
    <div className="w-full h-32 bg-gray-700 mb-2"></div>
    <div className="flex justify-between">
      <Knob label="UNISON" value={0}/>
      <Knob label="DETUNE" value={0}/>
      <Knob label="BLEND" value={0}/>
      <Knob label="PHASE" value={0}/>
      <Knob label="RAND" value={0}/>
    </div>
    <div className="flex justify-between mt-2">
      <Knob label="WT POS" value={0}/>
      <div className="flex items-center">
        <span className="text-gray-400 text-xs mr-1">REMAP 1</span>
        <button className="bg-gray-700 px-1">{'<'}</button>
        <button className="bg-gray-700 px-1 ml-1">{'>'}</button>
      </div>
      <Knob label="PAN" value={0}/>
      <Knob label="LEVEL" value={0}/>
    </div>
  </div>
);

export default OscillatorModule;