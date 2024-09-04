import React from 'react';
import Knob from './knob';
import { EnvelopeConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import EnvelopeWaveform from '@/components/icons/waveforms/EnvelopeWaveform';
import EmptyEnvelopeWaveform from '@/components/icons/waveforms/EmptyEnvelopeWaveform';

type EnvelopeProps = {
  title: string;
  config: EnvelopeConfig | null
}

const EnvelopeModule: React.FC<EnvelopeProps> = ({title, config}: EnvelopeProps) => (
  /*

   */
    <DisableableComponent disabled={config === null}>
      <div className="w-full h-full bg-gray-800 p-2 rounded-lg">
        <p>{title}</p>
        <div className="h-48 border border-zinc-600  bg-gray-700 rounded-md p-2 mb-2">
          {config ?
            <EnvelopeWaveform attack={config.attack} hold={config.hold} decay={config.decay} sustain={config.sustain}
              //@ts-ignore
                              release={config.release} className="w-full h-full text-blue-400 stroke-2" />
            : <EmptyEnvelopeWaveform />
          }
        </div>

        <div className="flex justify-between space-x-2">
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
