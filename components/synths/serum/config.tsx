export interface OscillatorConfig {
  shape: string;
  unison: number; // how to do min maxing
  detune: number;
  blend: number;
  phase: number;
  rand: number;
  pan: number;
  level: number;
}

export interface SubConfig {
  shape: string;
  directOut: boolean;
  pan: number;
  level: number;
  octave: number;
}

export interface NoiseConfig {
  directOut: boolean;
  keyMap: boolean;
  phase: number;
  rand: number;
  pitch: number;
  pan: number;
  level: number;
}

export interface FilterConfig {
  filterOscA: boolean;
  filterOscB: boolean;
  filterNoise: boolean;
  filterSub: boolean;
  cutoff: number;
  resonance: number;
  pan: number;
  drive: number;
  mix: number;
}

export interface SerumConfig {
  oscA: OscillatorConfig;
  oscB: OscillatorConfig | null;
  noise: NoiseConfig | null;
  sub: SubConfig | null;
  filter: FilterConfig | null;
}