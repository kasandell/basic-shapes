import {
  ConfigurableValue, EnvelopeConfig, FilterConfig, LFOConfig,
  NoiseConfig,
  OscillatorConfig,
  SerumConfig,
  SubConfig
} from '@/components/synths/serum/config';
import { LfoSettings, ModulationSettings, VitalConfig, VitalSettings } from '@/components/synths/vital/config';
import { BASIC_VITAL_CONFIG } from '@/utils/synth/basic-vital';
import { cache } from 'react';
import { SINE_LFO, TRIANGLE_LFO, SQUARE_LFO, SAW_DOWN_LFO, SAW_UP_LFO } from '@/utils/synth/lfos';

// TODO: is caching a good idea here? on one hand we don't have to recreate the file every time, on the other hand its 300kb
export const translateSerumToVital = /*cache(*/(config: SerumConfig) => {

  var data = structuredClone(BASIC_VITAL_CONFIG);
  var modulations: IntermediateModulation[] = []
  let [newData, ims] = mapOscillatorSettings(config.oscA, data, 1);
  data = newData;
  modulations.push(...ims);
  if (config.oscB) {
    let [newData, ims] = mapOscillatorSettings(config.oscB, data, 2);
    data = newData;
    modulations.push(...ims);
  }
  if (config.sub) {
    let [newData, ims] = mapSubSettings(config.sub, data);
    data = newData;
    modulations.push(...ims);
  }

  if (config.noise) {
    let [newData, ims] = mapNoise(config.noise, data);
    data = newData;
    modulations.push(...ims);
  }

  let envMappings:[EnvelopeConfig | null, number][] = [[config.env1, 1], [config.env2, 2], [config.env3, 3]];
  for (let [env, num] of envMappings) {
    if (env) {
      let [newData, ims] = mapEnv(env, data, num);
      data = newData;
      modulations.push(...ims);
    }
  }

  let lfoMappings:[LFOConfig | null, number][] = [[config.lfo1, 1], [config.lfo2, 2], [config.lfo3, 3], [config.lfo4, 4]];
  for (let [lfo, num] of lfoMappings) {
    if (lfo) {
      let [newData, ims] = mapLFO(lfo, data, num);
      data = newData;
      modulations.push(...ims);
    }
  }

  if (config.filter) {
    let [newData, ims] = mapFilter(config.filter, data);
    data = newData;
    modulations.push(...ims);
  }

  data = translateMappings(modulations, data);

  return data;
}//)


interface IntermediateModulation {
  destination: string;
  source: string;
  amount: number;
}


interface Mapping {
  name: string;
  scale: number | undefined;
}

function translateMappings(mappings: IntermediateModulation[], vital: VitalConfig): VitalConfig {

  const mappingsArray = new Array(64).fill(0).map(el => {
    let body: ModulationSettings = { destination: '', source: '' }
    return body;
  });

  for (const [idx, val] of mappings.entries()) {
    let mapVal: ModulationSettings = {
      destination: val.destination,
      source: val.source
    }
    mappingsArray[idx] = mapVal
    // @ts-ignore
    vital.settings[`modulation_${idx+1}_amount`] = val.amount / 100;
  }
  vital.settings.modulations = mappingsArray
  return vital;
}

function mapLFO(config: LFOConfig, vital: VitalConfig, vital_translated_dest: number): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  // TODO: handle direct out
  let mapping: Map<string, Mapping> = new Map([
    ['rate', {name: `lfo_${vital_translated_dest}_tempo`, scale: undefined}],
    ['mode', {name: `lfo_${vital_translated_dest}_smooth_mode`, scale: undefined}],// 2x
  ])


  var rate = 0.0;
  // TODO: why must it be get here?
  switch (config.rate) {
    case '32_BAR':
      // @ts-ignore
      rate = 1.0;
      break;
    case  '16_BAR':
      rate = 2.0;
      break;
    case  '8_BAR':
      rate = 3.0;
      break;
    case  '4_BAR':
      rate = 4.0;
      break;
    case  '2_BAR':
      rate = 5.0;
      break;
    case  '1_BAR':
      rate = 6.0;
      break;
    case  '1_2':
      rate = 7.0;
      break;
    case  '1_4':
      rate = 8.0;
      break;
    case  '1_8':
      rate = 9.0;
      break;
    case  '1_16':
      rate = 10.0;
      break;
    case  '1_32':
      rate = 11.0;
      break;
    case  '1_64':
      rate = 12.0;
      break;
    case  '1_128':
      // 128 and 256 don't exist in vital
      rate = 12.0;
      break;
    case  '1_256':
      rate = 12.0;
      break;
    default:
      rate = 0.0;
      break;
  }
  // @ts-ignore
  vital.settings[mapping.get('rate').name] = rate;
  var mode = 0.0;
  switch (config.mode) {
    case 'OFF':
      mode = 1.0;
      break;
    case 'ENV':
      mode = 2.0;
      break;
    case 'TRIG':
      mode = 0.0;
      break;
    default:
      mode = 0.0;
      break;
  }
  // @ts-ignore
  vital.settings[mapping.get('mode').name] = mode;

  var shape: LfoSettings = TRIANGLE_LFO;
  switch (config.shape) {
    case 'TRIANGLE':
      shape = TRIANGLE_LFO;
      break;
    case 'SINE':
      shape = SINE_LFO;
      break;
    case 'SQUARE':
      shape = SQUARE_LFO;
      break;
    case 'SAW_UP':
      shape = SAW_UP_LFO;
      break;
    case 'SAW_DOWN':
      shape = SAW_DOWN_LFO;
      break;

  }
  vital.settings.lfos[vital_translated_dest - 1] = shape;
  // map these numerically
  return [vital, []]
}

function mapEnv(config: EnvelopeConfig, vital: VitalConfig, vital_translated_dest: number): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  // TODO: handle direct out
  let mapping: Map<string, Mapping> = new Map([
    ['attack', {name: `env_${vital_translated_dest}_attack`, scale: .001}],
    ['hold', {name: `env_${vital_translated_dest}_hold`, scale: .001}],
    ['decay', {name: `env_${vital_translated_dest}_decay`, scale: .001}],
    ['sustain', {name: `env_${vital_translated_dest}_sustain`, scale: 1}],
    ['release', {name: `env_${vital_translated_dest}_release`, scale: .001}],
  ])
  // map these numerically
  for (let [key, value] of mapping) {
    if (key == 'sustain') {
      // @ts-ignore
      vital.settings[value.name] = config[key] //* (value.scale ? value.scale : 1)
    } else {
      // @ts-ignore
      vital.settings[value.name] = Math.pow(config[key] * 0.001, 1/4);//* (value.scale ? value.scale : 1)
    }
  }
  return [vital, []]
}

function mapFilter(config: FilterConfig, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  // TODO: handle direct out

  vital.settings.filter_1_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    // todo: on 12db vs 24db?
    ['shape', {name: `filter_1_blend`, scale: undefined}], // map this based on hi-low
    ['filterOscA', {name: `osc_1_destination`, scale: undefined}],
    ['filterOscB', {name: `osc_2_destination`, scale: undefined}],
    ['filterSub', {name: `osc_3_destination`, scale: undefined}],
    ['filterNoise', {name: `sample_destination`, scale: undefined}],
    ['cutoff', {name: `filter_1_cutoff`, scale: 1}],
    ['resonance', {name: `filter_1_resonance`, scale: .01}],
    ['pan', {name: `filter_1_pan`, scale: .02}],
    ['drive', {name: `filter_1_drive`, scale: .01}],
    ['mix', {name: `filter_1_mix`, scale: .01}],
  ])
  // map these numerically
  for (let [key, value] of mapping) {
    // @ts-ignore
    if (key === 'shape') {
        vital.settings.filter_1_blend = config[key].includes('LOW') ? 0.0 : 2.0
    } else if (key.startsWith('filter')) {
      // @ts-ignore
      let isSet: boolean = config[key]
      if (isSet) {
        // @ts-ignore
        vital.settings[value.name] = 0.0; // todo: is this right?
      }
    } else {
      // @ts-ignore
      let oscValue = config[key] as ConfigurableValue;
      if (oscValue.lfoMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.lfoMod.lfo.toLowerCase(),
          amount: oscValue.lfoMod.amount
        }
        modulations.push(im);
      }
      if (oscValue.envMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.envMod.envelope.toLowerCase(),
          amount: oscValue.envMod.amount
        }
        modulations.push(im)
      }
      if(key == 'cutoff') {
        // don't ask me why this works. this is line of best fit from trial and error
        vital.settings.filter_1_cutoff = 17.3282 * Math.log(0.122468 * config[key].value)
      } else {
        // @ts-ignore
        vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
      }
    }
  }
  return [vital, modulations]
}


function mapNoise(config: NoiseConfig, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  // @ts-ignore
  vital.settings.sample_on = 1.0;
  vital.settings.sample_keytrack = config.keyMap ? 1.0 : 0.0;
  // TODO: directOut
  let mapping: Map<string, Mapping> = new Map([
    // no concept of phase
    // ['phase', {name: `osc_${vital_translated_dest}_transpose`, scale: 1}],
    ['rand', {name: `sample_random_phase`, scale: .01}],
    //['pitch', {name: `sample_transpose`, scale: 12}], // TODO: right scale?
    ['pan', {name: `sample_pan`, scale: .02}],// 2x
    ['level', {name: `sample_level`, scale: 0.01}], // 0-1
  ])
  for (let [key, value] of mapping) {
    if (key == 'shape') {
      // @ts-ignore
      vital.settings[value.name] = mapWaveformToPosition(config[key]);
    } else {
      // @ts-ignore
      let oscValue = config[key] as ConfigurableValue;
      if (oscValue.lfoMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.lfoMod.lfo.toLowerCase(),
          amount: oscValue.lfoMod.amount
        }
        modulations.push(im);
      }
      if (oscValue.envMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.envMod.envelope.toLowerCase(),
          amount: oscValue.envMod.amount
        }
        modulations.push(im)
      }
      // @ts-ignore
      vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
    }
  }
  return [vital, modulations]
}
function mapSubSettings(config: SubConfig, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  let vital_translated_dest = 3;
  // @ts-ignore
  vital.settings[`osc_${vital_translated_dest}_on`] = 1.0;
  var modulations: IntermediateModulation[] = [];
  // TODO: handle direct out
  let mapping: Map<string, Mapping> = new Map([
    ['shape', {name: `osc_${vital_translated_dest}_wave_frame`, scale: undefined}],
    ['pan', {name: `osc_${vital_translated_dest}_pan`, scale: .02}],// 2x
    ['level', {name: `osc_${vital_translated_dest}_level`, scale: 0.01}], // 0-1
    ['octave', {name: `osc_${vital_translated_dest}_transpose`, scale: 12}],
  ])
  for (let [key, value] of mapping) {
    if (key == 'shape') {
      // @ts-ignore
      vital.settings[value.name] = mapWaveformToPosition(config[key]);
    } else {
      // @ts-ignore
      let oscValue = config[key] as ConfigurableValue;
      if (oscValue.lfoMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.lfoMod.lfo.toLowerCase(),
          amount: oscValue.lfoMod.amount
        }
        modulations.push(im);
      }
      if (oscValue.envMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.envMod.envelope.toLowerCase(),
          amount: oscValue.envMod.amount
        }
        modulations.push(im)
      }
      // @ts-ignore
      vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
    }
  }

  vital.settings.osc_3_unison_voices = 1;
  vital.settings.osc_3_unison_detune = 0;
  vital.settings.osc_3_unison_blend = 0;
  vital.settings.osc_3_random_phase = 0;
  return [vital, modulations]
}



function mapOscillatorSettings(config: OscillatorConfig, vital: VitalConfig, vital_translated_dest: number): [VitalConfig, IntermediateModulation[]] {

  var modulations: IntermediateModulation[] = [];
  // @ts-ignore
  vital.settings[`osc_${vital_translated_dest}_on`] = 1.0;
  // TODO: do filters later
  let mapping: Map<string, Mapping> = new Map([
    ['shape', {name: `osc_${vital_translated_dest}_wave_frame`, scale: undefined}],
    ['unison', {name: `osc_${vital_translated_dest}_unison_voices`, scale: 1}],
    ['detune', {name: `osc_${vital_translated_dest}_unison_detune`, scale: .01}],
    ['blend', {name: `osc_${vital_translated_dest}_unison_blend`, scale: .01}],
    ['rand', {name: `osc_${vital_translated_dest}_random_phase`, scale: .01}],
    ['pan', {name: `osc_${vital_translated_dest}_pan`, scale: .02}],// 2x
    ['level', {name: `osc_${vital_translated_dest}_level`, scale: 0.01}], // 0-1
    ['coarse', {name: `osc_${vital_translated_dest}_transpose`, scale: 1}],
    ['fine', {name: `osc_${vital_translated_dest}_tune`, scale: 0.01}],
  ])
  for (let [key, value] of mapping) {
    if (key == 'shape') {
      // @ts-ignore
      vital.settings[value.name] = mapWaveformToPosition(config[key]);
    } else {
      // @ts-ignore
      let oscValue = config[key] as ConfigurableValue;
      if (oscValue.lfoMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.lfoMod.lfo.toLowerCase(),
          amount: oscValue.lfoMod.amount
        }
        modulations.push(im);
      }
      if (oscValue.envMod) {
        let im: IntermediateModulation = {
          destination: value.name,
          source: oscValue.envMod.envelope.toLowerCase(),
          amount: oscValue.envMod.amount
        }
        modulations.push(im)
      }
      // @ts-ignore
      vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
    }
  }
  return [vital, modulations]
}

function mapWaveformToPosition(waveform: string) {
  switch (waveform) {
    case "SINE":
      return 145;
    case "TRIANGLE":
      return 0;
    case "SQUARE":
      return 100;
    case "PULSE":
      return 256;
    case "SAW":
      return 90;
    case "ROUND_RECTANGLE":
      return 200;
    default:
      return 0;
  }
}