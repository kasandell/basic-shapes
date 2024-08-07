import React from 'react';
import Knob from './knob';
import { Envelope, EnvelopeConfig, EnvelopeModulation } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import EnvelopeWaveform from '@/components/icons/waveforms/EnvelopeWaveform';
import EmptyEnvelopeWaveform from '@/components/icons/waveforms/EmptyEnvelopeWaveform';

type EnvelopeProps = {
  title: string;
  config: EnvelopeConfig | null
}

const EnvelopeModule: React.FC<EnvelopeProps> = ({title, config}: EnvelopeProps) => (
  <DisableableComponent disabled={config === null}>
    <div className="bg-gray-800 p-2 rounded-lg">
      <p>{title}</p>
      <div className="border border-zinc-600 rounded-md p-2">
        {config ?
          <EnvelopeWaveform attack={config.attack} hold={config.hold} decay={config.decay} sustain={config.sustain}
                            release={config.release} />
          : <EmptyEnvelopeWaveform />
        }
      </div>
        <div className="flex justify-between">
          <Knob label="ATTACK" value={config?.attack ?? 0} min={0} max={32000} />
          <Knob label="HOLD" value={config?.hold ?? 0} min={0} max={32000} />
          <Knob label="DECAY" value={config?.decay ?? 0} min={0} max={100} />
          <Knob label="SUSTAIN" value={config?.sustain ?? 0} min={0} max={32000} />
          <Knob label="RELEASE" value={config?.release ?? 0} min={0} max={32000} />
        </div>
      </div>
  </DisableableComponent>
);

export default EnvelopeModule;