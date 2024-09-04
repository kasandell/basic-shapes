import React from 'react';
import SubModule from '@/components/synths/serum/sub-module';
import NoiseModule from '@/components/synths/serum/noise-module';
import OscillatorModule from '@/components/synths/serum/oscillator-module';
import FilterModule from '@/components/synths/serum/filter-module';
import EnvelopeTabModule from '@/components/synths/serum/env-tab-module';
import LfoTabModule from '@/components/synths/serum/lfo-tab-module';
import EffectsBankModule from '@/components/synths/serum/effects-bank-module';
import { SerumConfig } from '@/components/synths/serum/config';

type SerumProps = {
  config: SerumConfig
};
const SerumFxPage: React.FC<SerumProps> = ({ config }: SerumProps) => {
  return (
      <div className="flex flex-col">
        <div className="pt-2 w-full h-full">
          <EffectsBankModule config={config.effectsRack ?? null} />
        </div>
      </div>
  );
}

export default SerumFxPage;
