import React from 'react';
import Knob from './knob';
import Toggle from './toggle';

const SubModule: React.FC = () => (
  <div className="bg-gray-800 p-2 rounded-lg mb-2">
    <div className="flex justify-between mb-2">
      <span className="text-gray-400">SUB</span>
      <Toggle label="DIRECT OUT" isOn={false} />
    </div>
    <div className="h-12 bg-gray-700 mb-2"></div>
    <div className="flex justify-between">
      <Knob label="OCTAVE" value={70}/>
      <Knob label="PAN" value={50}/>
      <Knob label="LEVEL" value={100}/>
    </div>
  </div>
);

export default SubModule;