export interface ConfigurableValue {
  value: number;
  envMod: EnvelopeModulation | null;
  lfoMod: LFOModulation | null;
}

export enum Envelope {
  ENV_1 = "ENV_1",
  ENV_2 = "ENV_2",
  ENV_3 = "ENV_3"
}

export enum LFO {
  LFO_1 = "LFO_1",
  LFO_2 = "LFO_2",
  LFO_3 = "LFO_3",
  LFO_4 = "LFO_4",
}
export interface EnvelopeModulation {
  envelope: Envelope,
  amount: number;
}

export interface LFOModulation {
  lfo: LFO,
  amount: number;
}
export interface OscillatorConfig {
  shape: string;
  unison: ConfigurableValue;
  detune: ConfigurableValue;
  blend: ConfigurableValue;
  phase: ConfigurableValue;
  rand: ConfigurableValue;
  pan: ConfigurableValue;
  level: ConfigurableValue;
  coarse: ConfigurableValue;
  fine: ConfigurableValue;
}

export interface SubConfig {
  shape: string;
  directOut: boolean;
  pan: ConfigurableValue;
  level: ConfigurableValue;
  octave: ConfigurableValue;
}

export interface NoiseConfig {
  directOut: boolean;
  keyMap: boolean;
  phase: ConfigurableValue;
  rand: ConfigurableValue;
  pitch: ConfigurableValue;
  pan: ConfigurableValue;
  level: ConfigurableValue;
}

export interface FilterConfig {
  shape: string;
  filterOscA: boolean;
  filterOscB: boolean;
  filterNoise: boolean;
  filterSub: boolean;
  cutoff: ConfigurableValue;
  resonance: ConfigurableValue;
  pan: ConfigurableValue;
  drive: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface EnvelopeConfig {
  attack: number;
  hold: number;
  decay: number;
  sustain: number;
  release: number;
}

export interface LFOConfig {
  rate: string;
  mode: string;
  shape: string;
}

export interface DelayEffect {
  order: number;
  type: string;
  leftTempo: string;
  rightTempo: string;
  cutoff: ConfigurableValue;
  resonance: ConfigurableValue;
  feedback: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface CompressorEffect {
  order: number;
  type: string;
  threshold: ConfigurableValue;
  ratio: string;
  attack: ConfigurableValue;
  release: ConfigurableValue;
  gain: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface ChorusEffect {
  order: number;
  rate: string;
  delay1: ConfigurableValue;
  delay2: ConfigurableValue;
  depth: ConfigurableValue;
  feed: ConfigurableValue;
  filter: ChorusFilterConfig;
  mix: ConfigurableValue;
}

export interface ChorusFilterConfig {
  shape: string;
  cutoff: ConfigurableValue;
}

export interface DistortionEffect {
  order: number;
  type: string;
  drive: ConfigurableValue;
  filter: string;
  cutoff: ConfigurableValue;
  resonance: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface EqualizerEffect {
  order: number;
  lowType: string;
  lowCutoff: ConfigurableValue;
  lowResonance: ConfigurableValue;
  lowGain: ConfigurableValue;
  highType: string;
  highCutoff: ConfigurableValue;
  highResonance: ConfigurableValue;
  highGain: ConfigurableValue;
}

export interface PhaserEffect {
  order: number;
  rate: string;
  depth: ConfigurableValue;
  frequency: ConfigurableValue;
  feedback: ConfigurableValue;
  phase: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface FlangerEffect {
  order: number;
  rate: string;
  depth: ConfigurableValue;
  feedback: ConfigurableValue;
  phase: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface ReverbEffect {
  order: number;
  type: string;
  size: ConfigurableValue;
  preDelay: ConfigurableValue;
  decay: ConfigurableValue;
  lowCut: ConfigurableValue;
  highCut: ConfigurableValue;
  damp: ConfigurableValue;
  width: ConfigurableValue;
  spinRate: ConfigurableValue;
  spinDepth: ConfigurableValue;
  mix: ConfigurableValue;
}

export interface EffectsRack {
  chorus: ChorusEffect | null;
  compressor: CompressorEffect | null;
  delay: DelayEffect | null;
  distortion: DistortionEffect | null;
  equalizer: EqualizerEffect | null;
  phaser: PhaserEffect | null;
  flanger: FlangerEffect | null;
  reverb: ReverbEffect | null;
}

export interface SerumConfig {
  oscA: OscillatorConfig;
  oscB: OscillatorConfig | null;
  noise: NoiseConfig | null;
  sub: SubConfig | null;
  filter: FilterConfig | null;
  env1: EnvelopeConfig;
  env2: EnvelopeConfig | null;
  env3: EnvelopeConfig | null;
  lfo1: LFOConfig | null;
  lfo2: LFOConfig | null;
  lfo3: LFOConfig | null;
  lfo4: LFOConfig | null;
  effectsRack: EffectsRack | null;
}
