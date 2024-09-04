import React from 'react';
import Knob from './knob';
import Toggle from './toggle';
import { FilterConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import HiPass from '@/components/icons/filters/HiPass';
import LoPass from '@/components/icons/filters/LoPass';

type FilterProps = {
  config: FilterConfig | null
}

const FilterModule: React.FC<FilterProps> = ({config}: FilterProps) => {
  const filterParams = 'w-full h-full stroke-2 text-blue-400'
  return (
    <div className="w-full h-full">
  <DisableableComponent disabled={config === null}>
  <div className="w-full h-full bg-gray-800 p-2 rounded-lg">
    <div className="flex justify-between mb-2">
      <span className="text-gray-400">FILTER</span>
      <div className="flex">
        <span className="text-zinc-400 mr-2 font-bold">MG {config?.shape !== undefined && config?.shape.includes('HIGH') ? 'HIGH' : 'LOW'} 24</span>
      </div>
    </div>
    <div className="w-full h-32 bg-gray-700 mb-2">
      {config?.shape !== undefined && config?.shape.includes('HIGH') ? <HiPass className={filterParams}/>: <LoPass className={filterParams} />}
    </div>
    <div className="flex justify-between mb-2">
      <Toggle label="A" isOn={config?.filterOscA ?? false} />
      <Toggle label="B" isOn={config?.filterOscB ?? false} />
      <Toggle label="N" isOn={config?.filterNoise ?? false} />
      <Toggle label="S" isOn={config?.filterSub ?? false} />
    </div>
    <div className="flex justify-between">
      <Knob label="CUTOFF" value={config?.cutoff ?? 0} min={8} max={22090}/>
      <Knob label="RES" value={config?.resonance ?? 0} min={0} max={100}/>
      <Knob label="PAN" value={config?.pan ?? 0} min={-50} max={50}/>
      <Knob label="DRIVE" value={config?.drive ?? 0} min={0} max={100}/>
      <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100}/>
    </div>
  </div>
  </DisableableComponent>
    </div>
);
}

export default FilterModule;
