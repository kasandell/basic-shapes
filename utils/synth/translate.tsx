import {
  ChorusEffect,
  CompressorEffect,
  ConfigurableValue,
  DelayEffect,
  DistortionEffect,
  EffectsRack,
  EnvelopeConfig,
  EqualizerEffect,
  FilterConfig,
  FlangerEffect,
  LFOConfig,
  NoiseConfig,
  OscillatorConfig, PhaserEffect,
  ReverbEffect,
  SerumConfig,
  SubConfig
} from '@/components/synths/serum/config';
import { LfoSettings, ModulationSettings, VitalConfig, VitalSettings } from '@/components/synths/vital/config';
import { BASIC_VITAL_CONFIG } from '@/utils/synth/basic-vital';
import { cache } from 'react';
import { SINE_LFO, TRIANGLE_LFO, SQUARE_LFO, SAW_DOWN_LFO, SAW_UP_LFO } from '@/utils/synth/lfos';
import {
  translateLfoMode,
  translateLfoShape,
  translateTempoToVital,
  mapWaveformToPosition,
  translateDelayType,
  translateDistortionType,
  translateDistortionFilterOrder,
  translateCompressorEnabledBands,
  translateEqualizerType, mapWaveformToWavetable
} from '@/utils/synth/translate-vital/map-enums';
import { IntermediateModulation, Mapping } from '@/utils/synth/translate-vital/types';
import { handlePossibleModulation } from '@/utils/synth/translate-vital/modulations';
import { DEFAULT_EFFECTS_CHAIN_ORDER } from '@/utils/synth/translate-vital/constants';
import { translateFrequency } from '@/utils/synth/translate-vital/map-frequency';
import { translateRate } from '@/utils/synth/display-helpers';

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

  if (config.filter) {
    let [newData, ims] = mapFilter(config.filter, data);
    data = newData;
    modulations.push(...ims);
  }

  if (config.effectsRack) {
    let [newData, ims] = mapEffectsRack(config.effectsRack, data);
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

  data = translateMappings(modulations, data);

  return data;
}//)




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


  let rate = translateTempoToVital(config.rate);
  // @ts-ignore
  vital.settings[mapping.get('rate').name] = rate;

  let mode = translateLfoMode(config.mode);
  // @ts-ignore
  vital.settings[mapping.get('mode').name] = mode;

  let shape: LfoSettings = translateLfoShape(config.shape);
  vital.settings.lfos[vital_translated_dest - 1] = shape;
  // map these numerically
  return [vital, []]
}

function mapEnv(config: EnvelopeConfig, vital: VitalConfig, vital_translated_dest: number): [VitalConfig, IntermediateModulation[]] {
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
    try {
      if (key == 'sustain') {
        // @ts-ignore
        vital.settings[value.name] = config[key] //* (value.scale ? value.scale : 1)
      } else {
        // @ts-ignore
        vital.settings[value.name] = Math.pow(config[key] * 0.001, 1 / 4);//* (value.scale ? value.scale : 1)
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping envelope key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, []]
}

function mapFilter(config: FilterConfig, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];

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
    try {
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
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key == 'cutoff') {
          // don't ask me why this works. this is line of best fit from trial and error
          console.log("FILTER CUTOFF")
          console.log(config[key].value);
          /*
          double MPENote::getFrequencyInHertz (double frequencyOfA) const noexcept
{
    auto pitchInSemitones = double (initialNote) + totalPitchbendInSemitones;
    return frequencyOfA * std::pow (2.0, (pitchInSemitones - 69.0) / 12.0);
}
           */
          vital.settings.filter_1_cutoff = translateFrequency(config[key].value)
          console.log(vital.settings.filter_1_cutoff);
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping filter settings for key: ${key}, config: ${config[key]}`);
      console.error(error);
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
    try {
      if (key == 'shape') {
        // @ts-ignore
        vital.settings[value.name] = mapWaveformToPosition(config[key]);
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        // @ts-ignore
        vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping noise settings for key: ${key}, config: ${config[key]}`);
      console.error(error);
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
    try {
      if (key == 'shape') {
        // @ts-ignore
        vital.settings[value.name] = mapWaveformToPosition(config[key]);
        vital.settings.wavetables[vital_translated_dest - 1] = mapWaveformToWavetable(config[key]);
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        // @ts-ignore
        vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping sub key: ${key} config: ${config[key]}`);
      console.error(error);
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
    try {
      if (key == 'shape') {
        // @ts-ignore
        vital.settings[value.name] = mapWaveformToPosition(config[key]);
        vital.settings.wavetables[vital_translated_dest - 1] = mapWaveformToWavetable(config[key]);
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
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping oscillator key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapEffectsRack(config: EffectsRack, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  let order = effectsBankOrder(config);
  vital.settings.effect_chain_order = order;
  let modulations: IntermediateModulation[] = []
  if (config.chorus) {
    let [newVital, ims] = mapChorus(config.chorus, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.compressor) {
    let [newVital, ims] = mapCompressor(config.compressor, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.delay) {
    let [newVital, ims] = mapDelay(config.delay, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.distortion) {
    let [newVital, ims] = mapDistortion(config.distortion, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.equalizer) {
    let [newVital, ims] = mapEqualizer(config.equalizer, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.phaser) {
    let [newVital, ims] = mapPhaser(config.phaser, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.flanger) {
    let [newVital, ims] = mapFlanger(config.flanger, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  if (config.reverb) {
    let [newVital, ims] = mapReverb(config.reverb, vital);
    vital = newVital;
    modulations.push(...ims);
  }
  return [vital, modulations]
}

function effectsBankOrder(config: EffectsRack) {
  /*
  default positioning is alphabetical:
  keep in mind, vital does not have hyper dimension that serum does
  chorus(1), compressor(2), delay(3), distortion(4), eq(5), filter(6), flanger(7), phaser(8), reverb(9)
 */
  var inOrder = getPresentElementsInOrder(config);
  var filled = fillInExtraElements(inOrder);
  var effectsChainOrder = getEffectsChainOrder(filled);
  return effectsChainOrder;
}

function getPresentElementsInOrder(config: EffectsRack) {
  var fx: string[] = [];
  for (let key of ['chorus', 'compressor', 'delay', 'distortion', 'phaser', 'equalizer', 'flanger', 'reverb']) {
    // @ts-ignore
    if (config[key] !== undefined && config[key] !== null) {
      // @ts-ignore
      fx.push([key, config[key].order])
    }
  }

  // @ts-ignore
  return fx.sort((a, b) => a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0)
    .map(el => el[0]);
}

function fillInExtraElements(fx: string[]) {
  const defaultOrder = Object.assign([], DEFAULT_EFFECTS_CHAIN_ORDER)
  var newFx = Object.assign([], fx);
  for (let item of defaultOrder) {
    if (!newFx.includes(item)) {
      newFx.push(item)
    }
  }
  return newFx;
}

function getEffectsChainOrder(fx: string[]) {
  var newFx = fx.map(el => DEFAULT_EFFECTS_CHAIN_ORDER.indexOf(el));
  var code = 0;
  for (var i = 1; i < DEFAULT_EFFECTS_CHAIN_ORDER.length; ++i) {

    var index = 0;
    for (var j = 0; j < i; ++j)
    index += newFx[i] < newFx[j] ? 1 : 0;
    code *= i + 1;
    code += index;
  }
  return code;
}

function mapChorus(config: ChorusEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.chorus_on = 1.0;
  vital.settings.chorus_voices = 1.0; //serum is 4, non-configurable
  vital.settings.chorus_spread = 0.5;
  let mapping: Map<string, Mapping> = new Map([
    ['rate', {name: `chorus_tempo`, scale: undefined}],
    ['delay1', {name: `chorus_delay_1`, scale: undefined}],
    ['delay2', {name: `chorus_delay_2`, scale: undefined}],
    ['depth', {name: `chorus_mod_depth`, scale: 1/26}],
    ['feed', {name: `chorus_feedback`, scale: 1/95}],
    ['filter', {name: `chorus_cutoff`, scale: (136 - 8) / 21096}],
    //['mix', {name: `chorus_mix`, scale: 0.01}],
  ])
  for (let [key, value] of mapping) {
    try {
      if (key == 'rate') {
        var rate = Math.min(translateTempoToVital(config[key]), 12); // 128 and 256th don't exist in vital
        vital.settings.chorus_tempo = rate;
      } else {
        // @ts-ignore
        let oscValue = key == 'filter' ? config[key].cutoff : config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key.includes('delay')) {
          // @ts-ignore
          vital.settings[value.name] = -10 + (config[key].value / 20) * Math.abs(10 - 5.64385986328125)
        } else if (key == 'filter') {
          // @ts-ignore
          vital.settings[value.name] = 8 + config[key].cutoff.value * (value.scale ? value.scale : 1)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping chorus settings for key: ${key}, config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapDelay(config: DelayEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  //return [vital, []]
  var modulations: IntermediateModulation[] = [];
  vital.settings.delay_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['type', {name: `delay_type`, scale: undefined}],
    ['leftTempo', {name: `delay_tempo`, scale: undefined}],
    ['rightTempo', {name: `delay_aux_tempo`, scale: undefined}],
    ['cutoff', {name: `delay_filter_cutoff`, scale: (136 - 8) / 13290}],
    ['resonance', {name: `delay_filter_spread`, scale: 7.5 / 100}],
    ['feedback', {name: `delay_feedback`, scale: 1/95}],
    ['mix', {name: `delay_mix`, scale: 0.01}],
  ])
  for (let [key, value] of mapping) {
    try {
      if (key == 'type') {
        vital.settings.delay_style = translateDelayType(config[key])
      } else if (key.includes('Tempo')) {
        // @ts-ignore
        var rate = Math.min(12, translateTempoToVital(config[key])) // 128 and 256th notes don't exist
        // @ts-ignore
        vital.settings[mapping[value.name]] = rate;
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key == 'cutoff') {
          // don't ask me why this works. this is line of best fit from trial and error
          vital.settings.delay_filter_cutoff = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping delay key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}


function mapDistortion(config: DistortionEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.distortion_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['type', {name: `distortion_type`, scale: undefined}],
    ['drive', {name: `distortion_drive`, scale: 30 / 100}],
    ['filter', {name: `distortion_filter_order`, scale: undefined}],
    ['cutoff', {name: `distortion_filter_cutoff`, scale: undefined}],
    ['resonance', {name: `distortion_filter_resonance`, scale: 7.5 / 100}],
    ['mix', {name: `distortion_mix`, scale: 0.01}],
  ])
  for (let [key, value] of mapping) {
    try {
      if (key == 'type') {
        // @ts-ignore
        //vital.settings[value.name] = mapWaveformToPosition(config[key]);
        vital.settings.distortion_type = translateDistortionType(config.type);
      } else if (key == 'filter') {
        vital.settings.distortion_filter_order = translateDistortionFilterOrder(config.filter);
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key == 'cutoff') {
          // don't ask me why this works. this is line of best fit from trial and error
          vital.settings.distortion_filter_cutoff = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping distortion key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapEqualizer(config: EqualizerEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.eq_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['lowType', {name: `eq_low_mode`, scale: undefined}],
    ['lowCutoff', {name: `eq_low_cutoff`, scale: undefined}],
    ['lowResonance', {name: `eq_low_resonance`, scale: 1/100}],
    ['lowGain', {name: `eq_low_gain`, scale: 15/24}],
    ['highType', {name: `eq_high_mode`, scale: undefined}],
    ['highCutoff', {name: `eq_high_cutoff`, scale: undefined}],
    ['highResonance', {name: `eq_high_resonance`, scale: 1/100}],
    ['highGain', {name: `eq_high_gain`, scale: 15 / 24}], // linear but clips at 15
  ])
  for (let [key, value] of mapping) {
    try {
      if (key.toLowerCase().includes('type')) {
        // @ts-ignore
        vital.settings[value.name] = translateEqualizerType(config[key]);
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key.toLowerCase().includes('cutoff')) {
          // don't ask me why this works. this is line of best fit from trial and error
          //@ts-ignore
          vital.settings[value.name] = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping equalizer key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapCompressor(config: CompressorEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  //enabled_bands = 0 for multi, 3 for single
  // need to figure out the threshold
  var modulations: IntermediateModulation[] = [];
  vital.settings.compressor_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['type', {name: `compressor_enabled_bands`, scale: undefined}],
    ['threshold', {name: `compressor_band_lower_threshold`, scale: 1.0}],
    ['ratio', {name: `compressor_band_lower_ratio`, scale: undefined}],
    ['attack', {name: `compressor_attack`, scale: .001}],
    ['release', {name: `compressor_release`, scale: .001}],
    ['gain', {name: `compressor_band_gain`, scale: 1}],
    ['mix', {name: `compressor_mix`, scale: 0.01}],
  ])
  for (let [key, value] of mapping) {
    try {
      if (key == 'type') {
        // @ts-ignore
        vital.settings.compressor_enabled_bands = translateCompressorEnabledBands(config.type);
      } else if (key == 'ratio') {
        // leave as default for now

      } else if (key == 'threshold') {
        // leave as default for now

      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        // @ts-ignore
        vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping compressor key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapPhaser(config: PhaserEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.phaser_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['rate', {name: `phaser_tempo`, scale: undefined}],
    ['depth', {name: `phaser_mod_depth`, scale: 48/100}],
    ['frequency', {name: `phaser_frequency`, scale: undefined}],
    ['feedback', {name: `phaser_feedback`, scale: 0.01}],
    ['phase', {name: `phaser_phase_offset`, scale: 1/360}],
    ['mix', {name: `phaser_dry_wet`, scale: 0.01}]
  ])
  for (let [key, value] of mapping) {
    try {
      if (key.toLowerCase().includes('rate')) {
        // @ts-ignore
        vital.settings[value.name] = Math.min(translateTempoToVital(config[key]), 10); // clip this
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key.toLowerCase().includes('frequency')) {
          // don't ask me why this works. this is line of best fit from trial and error
          //@ts-ignore
          vital.settings[value.name] = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping phaser key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapFlanger(config: FlangerEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.flanger_on = 1.0;
  let mapping: Map<string, Mapping> = new Map([
    ['rate', {name: `flanger_tempo`, scale: undefined}],
    ['depth', {name: `flanger_mod_depth`, scale: 48/100}],
    ['feedback', {name: `flanger_feedback`, scale: 0.01}],
    ['phase', {name: `flanger_phase_offset`, scale: 1/360}],
    ['mix', {name: `flanger_dry_wet`, scale: 0.01}]
  ])
  for (let [key, value] of mapping) {
    try {
      if (key.toLowerCase().includes('rate')) {
        // @ts-ignore
        vital.settings[value.name] = Math.min(translateTempoToVital(config[key]), 10); // clip this
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key.toLowerCase().includes('frequency')) {
          // don't ask me why this works. this is line of best fit from trial and error
          //@ts-ignore
          vital.settings[value.name] = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping flanger key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}

function mapReverb(config: ReverbEffect, vital: VitalConfig): [VitalConfig, IntermediateModulation[]] {
  var modulations: IntermediateModulation[] = [];
  vital.settings.reverb_on = 1.0;

  let mapping: Map<string, Mapping> = new Map([
    //['type', {name: ``, scale: undefined}],
    ['size', {name: `reverb_size`, scale: 48/100}],
    ['preDelay', {name: `reverb_decay`, scale: 0.01}],
    //['decay', {name: `flanger_phase_offset`, scale: 1/360}],
    ['lowCut', {name: `reverb_pre_low_cutoff`, scale: undefined}],
    ['highCut', {name: `reverb_pre_high_cutoff`, scale: undefined}],
    ['damp', {name: `reverb_chorus_amount`, scale: 0.01}],
    ['width', {name: `reverb_size`, scale: 0.01}],
    //['spinRate', {name: `flanger_dry_wet`, scale: 0.01}]
    //['spinDepth', {name: `flanger_dry_wet`, scale: 0.01}]
    ['mix', {name: `reverb_dry_wet`, scale: 0.01}]
  ])
  for (let [key, value] of mapping) {
    try {
      if (key.toLowerCase().includes('rate')) {
        // @ts-ignore
        vital.settings[value.name] = Math.min(translateTempoToVital(config[key]), 10); // clip this
      } else {
        // @ts-ignore
        let oscValue = config[key] as ConfigurableValue;
        modulations.push(...handlePossibleModulation(key, value.name, oscValue));
        if (key.toLowerCase().includes('cut')) {
          // don't ask me why this works. this is line of best fit from trial and error
          //@ts-ignore
          vital.settings[value.name] = translateFrequency(config[key].value)
        } else {
          // @ts-ignore
          vital.settings[value.name] = config[key].value * (value.scale ? value.scale : 1)
        }
      }
    } catch (error) {
      // @ts-ignore
      console.error(`Error mapping reverb key: ${key} config: ${config[key]}`);
      console.error(error);
    }
  }
  return [vital, modulations]
}
