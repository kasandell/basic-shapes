import React from 'react';
import Knob from './knob';
import { ChorusEffect, DelayEffect, DistortionEffect, OscillatorConfig } from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import WaveformForName from '@/components/synths/common/waveform-for-name';
import NumericalWindow from '@/components/synths/serum/numerical-window';
import { translateRate } from '@/utils/synth/display-helpers';
import Toggle from '@/components/synths/serum/toggle';

export interface DelayModuleProps {
  config: DelayEffect | null
}

const DelayModule: React.FC<DelayModuleProps> = ({config}: DelayModuleProps) => {
  return (
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full flex flex-row rounded-md bg-gray-600 justify-between items-center p-2 my-2">
      <p>Delay</p>
      <Knob label="FEEDBACK" value={config?.feedback ?? 0} min={0} max={100} />
      <p>L: {translateRate(config?.leftTempo ?? '1_4')}</p>
      <p>R: {translateRate(config?.rightTempo ?? '1_4')}</p>
      <NumericalWindow label={'F'} value={config?.cutoff ?? 0} />
      <NumericalWindow label={'Q'} value={config?.resonance ?? 0} />
      <div className="flex flex-col">
        <Toggle label={'NORMAL'} isOn={config?.type == 'NORMAL' ?? false} />
        <Toggle label={'PING PONG'} isOn={config?.type == 'PING_PONG' ?? false} />
        <Toggle label={'TAP -> DELAY'} isOn={config?.type == 'TAP_DELAY' ?? false} />
      </div>
      <Knob label="MIX" value={config?.mix ?? 0} min={0} max={100} />

    </div>
  </DisableableComponent>
  )
};

export default DelayModule;
