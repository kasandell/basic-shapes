import React from 'react';
import SubModule from '@/components/synths/serum/sub-module';
import NoiseModule from '@/components/synths/serum/noise-module';
import OscillatorModule from '@/components/synths/serum/oscillator-module';
import FilterModule from '@/components/synths/serum/filter-module';
import EnvelopeTabModule from '@/components/synths/serum/env-tab-module';
import LfoTabModule from '@/components/synths/serum/lfo-tab-module';
import { SerumConfig } from '@/components/synths/serum/config';

type SerumProps = {
  config: SerumConfig
};
const SerumOscPage: React.FC<SerumProps> = ({ config }: SerumProps) => {
  return (
      <div className="flex flex-col">
        <div className="h-auto flex flex-row py-2">
          <div className="h-full flex flex-col space-y-0.5 w-1/5 pr-2">
            <div className="h-1/2">
              <SubModule config={config.sub ?? null} />
            </div>
            <div className="h-1/2">
              <NoiseModule config={config.noise ?? null} />
            </div>
          </div>
          <div className="flex flex-row w-3/5 h-auto px-2 mx-2 items-begin justify-between space-x-1">
            <div className="w-1/2">
              <OscillatorModule title="Osc A" config={config.oscA} />
            </div>
            <div className="w-1/2">
              <OscillatorModule title="Osc B" config={config.oscB ?? null} />
            </div>
          </div>
          <div className="w-1/5 pl-2">
            <FilterModule config={config.filter ?? null} />
          </div>
        </div>
        <div className="h-96 flex flex-row items-center justify-evenly py-2 space-x-2">
          <div className="w-1/2 h-full">
            <EnvelopeTabModule env1={config.env1} env2={config.env2} env3={config.env3} />
          </div>
          <div className="w-1/2 h-full">
            <LfoTabModule lfo1={config.lfo1} lfo2={config.lfo2} lfo3={config.lfo3} lfo4={config.lfo4} />
          </div>
        </div>
      </div>
  );
}

export default SerumOscPage;
