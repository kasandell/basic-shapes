import React from 'react';
import {
  ChorusEffect,
  CompressorEffect, DelayEffect,
  DistortionEffect,
  EffectsRack, EqualizerEffect, FlangerEffect,
  LFOConfig, PhaserEffect, ReverbEffect
} from '@/components/synths/serum/config';
import DisableableComponent from '@/components/ui/DisableableComponent/disableable-component';
import LFOWaveform from '@/components/icons/waveforms/LFOWaveform';
import Toggle from '@/components/synths/serum/toggle';
import EmptyLfoWaveform from '@/components/icons/waveforms/EmptyLfoWaveform';
import { compileNonPath } from 'next/dist/shared/lib/router/utils/prepare-destination';
import ChorusModule from '@/components/synths/serum/chorus-module';
import DistortionModule from '@/components/synths/serum/distortion-module';
import CompressorModule from '@/components/synths/serum/compressor-module';
import DelayModule from '@/components/synths/serum/delay-module';
import EqualizerModule from '@/components/synths/serum/equalizer-module';
import PhaserModule from '@/components/synths/serum/phaser-module';
import FlangerModule from '@/components/synths/serum/flanger-module';
import ReverbModule from '@/components/synths/serum/reverb-module';

type EffectsBankProps = {
  config: EffectsRack | null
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

function getNonNullComponents(config: EffectsRack) {
  let elements = [
    ["chorus", config.chorus],
    ["distortion", config.distortion],
    ["delay", config.delay],
    ["compressor", config.compressor],
    ["equalizer", config.equalizer],
    ["phaser", config.phaser],
    ["flanger", config.flanger],
    ["reverb", config.reverb]
  ]
    .filter(e => e[1] !== null && e[1] !== undefined)
    .map(el => {
      var e: JSX.Element;
      // @ts-ignore
      var order: number = el[1].order;
      console.log(order, el[0]);
      switch(el[0]) {
        case "chorus":
          e = <ChorusModule config={el[1] as ChorusEffect} key="chorus"/>
          break;
        case "distortion":
          e = <DistortionModule config={el[1] as DistortionEffect} key="distortion"/>
          break;
        case "delay":
          e = <DelayModule config={el[1] as DelayEffect} key="delay"/>
          break;
        case "compressor":
          e = <CompressorModule config={el[1] as CompressorEffect} key="compressor"/>
          break;
        case "equalizer":
          e = <EqualizerModule config={el[1] as EqualizerEffect} key="equalizer"/>
          break;
        case "phaser":
          e = <PhaserModule config={el[1] as PhaserEffect} key="phaser"/>
          break;
        case "flanger":
          e = <FlangerModule config={el[1] as FlangerEffect} key="flanger"/>
          break;
        case "reverb":
          e = <ReverbModule config={el[1] as ReverbEffect} key="reverb"/>
          break;
      }
      // @ts-ignore
      return [order, e]
    }).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)
    .map(el => el[1])
  return elements;
}

const EffectsBankModule: React.FC<EffectsBankProps> = ({config}: EffectsBankProps) => (
  //{config !== null ? getNonNullComponents(config) : <div/>}
  <DisableableComponent disabled={config === null}>
    <div className="w-full h-full bg-gray-800 p-2 rounded-lg flex flex-col">
      <p className="font-semibold uppercase">Effects:</p>
      {config !== null ? getNonNullComponents(config) : <div/>}
    </div>
  </DisableableComponent>
);

export default EffectsBankModule;
