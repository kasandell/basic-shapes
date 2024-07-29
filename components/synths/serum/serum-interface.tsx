import React from 'react';
import SubModule from './sub-module';
import NoiseModule from './noise-module';
import OscillatorModule from './oscillator-module';
import FilterModule from './filter-module';
import { SerumConfig } from '@/components/synths/serum/config';

type SerumProps = {
  config: SerumConfig
};
const SerumInterface: React.FC<SerumProps> = ({config}: SerumProps) => (
  <div className="bg-gray-900 p-4">
    <div className="flex">
      <div className="w-1/4 pr-2">
        <SubModule config={config.sub ?? null}/>
        <NoiseModule config={config.noise ?? null}/>
      </div>
      <div className="w-1/2 px-2">
        <OscillatorModule title="Osc A" config={config.oscA}/>
        <OscillatorModule title="Osc B" config={config.oscB ?? null}/>
      </div>
      <div className="w-1/4 pl-2">
        <FilterModule config={config.filter ?? null}/>
      </div>
    </div>
  </div>
);

export default SerumInterface;