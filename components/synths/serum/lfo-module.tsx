import React from 'react';
import { LFOConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import LFOWaveform from '@/components/icons/waveforms/LFOWaveform';
import Toggle from '@/components/synths/serum/toggle';
import EmptyLfoWaveform from '@/components/icons/waveforms/EmptyLfoWaveform';
import { translateRate } from '@/utils/synth/display-helpers';

type LFOProps = {
  title: string;
  config: LFOConfig | null
}



const LFOModule: React.FC<LFOProps> = ({title, config}: LFOProps) => (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full bg-gray-800 p-2 rounded-lg">
      <p>{title}</p>
      <div className="border border-zinc-600 bg-gray-700 rounded-md p-2 mb-2">
        {config ?
          <LFOWaveform shape={config.shape}/>
          :
          <EmptyLfoWaveform />
        }
      </div>
      <div className="flex flex-row w-full h-full" >
        <div className="flex flex-col w-1/2 space-y-0.5">
          Mode
          <Toggle label="TRIG" isOn={config?.mode === 'TRIG' ?? false} />
          <Toggle label="ENV" isOn={config?.mode === 'ENV' ?? false} />
          <Toggle label="OFF" isOn={config?.mode === 'OFF' ?? false} />
        </div>
        <div className="w-1/2 h-full">
          {config?.rate ? <p>Rate: {translateRate(config?.rate)}</p> : <div />}
        </div>
      </div>
      </div>
  </DisableableComponent>
);

export default LFOModule;
