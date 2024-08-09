import React from 'react';
import Knob from './knob';
import { Envelope, EnvelopeConfig, EnvelopeModulation, LFO, LFOConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import EnvelopeWaveform from '@/components/icons/waveforms/EnvelopeWaveform';
import EmptyEnvelopeWaveform from '@/components/icons/waveforms/EmptyEnvelopeWaveform';
import LFOWaveform from '@/components/icons/waveforms/LFOWaveform';
import Toggle from '@/components/synths/serum/toggle';

type LFOProps = {
  title: string;
  config: LFOConfig | null
}

function translateRate(rate: string) {
  var parts = rate.split("_");
  var [first, second] = [parts[0], parts[1]]
  if (isNaN(Number(second))) {
    return `${first} ${second.toLowerCase()}`
  } else {
    return `${first}/${second} note`
  }

}

const LFOModule: React.FC<LFOProps> = ({title, config}: LFOProps) => (
  <DisableableComponent disabled={config === null}>
    <div className="bg-gray-800 p-2 rounded-lg">
      <p>{title}</p>
      <div className="border border-zinc-600 rounded-md p-2">
        {config ?
          <LFOWaveform shape={config.shape}/>
          :
          <EmptyEnvelopeWaveform />
        }
      </div>
      <div className="flex flex-row w-full h-full" >
        <div className="flex flex-col w-1/2 h-full space-y-1">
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