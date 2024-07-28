import React from 'react';
import Knob from './knob';
import Toggle from './toggle';


const FilterModule: React.FC = () => (
  <div className="bg-gray-800 p-2 rounded-lg">
    <div className="flex justify-between mb-2">
      <span className="text-gray-400">FILTER</span>
      <div className="flex">
        <span className="text-gray-400 mr-2">MG Low 12</span>
        <button className="bg-gray-700 px-1">{'<'}</button>
        <button className="bg-gray-700 px-1 ml-1">{'>'}</button>
      </div>
    </div>
    <div className="w-full h-32 bg-gray-700 mb-2"></div>
    <div className="flex justify-between mb-2">
      <Toggle label="A" isOn={true} />
      <Toggle label="B" isOn={true} />
      <Toggle label="N" isOn={false} />
      <Toggle label="S" isOn={false} />
    </div>
    <div className="flex justify-between">
      <Knob label="CUTOFF" value={0}/>
      <Knob label="RES" value={0}/>
      <Knob label="PAN" value={0}/>
      <Knob label="DRIVE" value={0}/>
      <Knob label="FAT" value={0}/>
      <Knob label="MIX" value={0}/>
    </div>
  </div>
);

export default FilterModule;