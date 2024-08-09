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
}