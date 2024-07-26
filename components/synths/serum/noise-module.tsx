import React from 'react';
import Knob from './knob';
import Toggle from './toggle';

const NoiseModule: React.FC = () => (
  <div className="bg-gray-800 p-2 rounded-lg">
    <span className="text-gray-400 mb-2 block">NOISE</span>
    <div className="h-12 bg-gray-700 mb-2"></div>
    <div className="flex justify-between mb-2">
      <Toggle label="" isOn={true} />
      <Toggle label="" isOn={true} />
      <Knob label="PHASE" value={0}/>
      <Knob label="RAND" value={0}/>
    </div>
    <div className="flex justify-between">
      <Knob label="PITCH" value={0}/>
      <Knob label="PAN" value={0}/>
      <Knob label="LEVEL" value={0}/>
    </div>
  </div>
);

export default NoiseModule;