import React from 'react';
import SubModule from './sub-module';
import NoiseModule from './noise-module';
import OscillatorModule from './oscillator-module';
import FilterModule from './filter-module';
import { SerumConfig } from '@/components/synths/serum/config';
import EnvelopeModule from '@/components/synths/serum/envelope-module';
import LFOModule from '@/components/synths/serum/lfo-module';
import EffectsBankModule from '@/components/synths/serum/effects-bank-module';

type SerumProps = {
  config: SerumConfig
};
const SerumInterface: React.FC<SerumProps> = ({ config }: SerumProps) => {
  return (
    <div className="h-auto bg-black border border-white border-2 rounded-md p-4 m-4">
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
          <EnvelopeModule title="Env 1" config={config.env1} />
          <EnvelopeModule title="Env 2" config={config.env2 ?? null} />
          <EnvelopeModule title="Env 3" config={config.env3 ?? null} />
        </div>
        <div className="h-96 flex flex-row items-center justify-evenly py-2 space-x-2">
          <LFOModule title="Lfo 1" config={config.lfo1 ?? null} />
          <LFOModule title="Lfo 2" config={config.lfo2 ?? null} />
          <LFOModule title="Lfo 3" config={config.lfo3 ?? null} />
          <LFOModule title="Lfo 4" config={config.lfo4 ?? null} />
        </div>
        <div className="w-full h-full">
          <EffectsBankModule config={config.effectsRack ?? null} />
        </div>
      </div>
    </div>
  );
}

export default SerumInterface;
