import { LfoSettings } from '@/components/synths/vital/config';
import { SAW_DOWN_LFO, SAW_UP_LFO, SINE_LFO, SQUARE_LFO, TRIANGLE_LFO } from '@/utils/synth/lfos';
import { BASIC_SHAPES_WAVETABLE } from '@/utils/synth/translate-vital/wavetables/basic-shapes';
import { BASIC_MINI_WAVETABLE } from '@/utils/synth/translate-vital/wavetables/basic-mini';

export function translateTempoToVital(input: string) {
  var rate = 0.0;
  // TODO: why must it be get here?
  switch (input) {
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
  return rate;
}


export function translateLfoMode(input: string) {
  var mode = 0.0;
  switch (input) {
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
  return mode;
}

export function translateLfoShape(input: string) {
  var shape: LfoSettings = TRIANGLE_LFO;
  switch (input) {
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
  return shape;
}

export function mapWaveformToPosition(waveform: string) {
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
    case "BASIC_MINI":
      return 0;
    default:
      return 0;
  }
}

export function mapWaveformToWavetable(waveform: string) {
  switch (waveform) {
    // everything not basic mini gets basic shapes
    case "BASIC_MINI":
      return BASIC_MINI_WAVETABLE;
    default:
      return BASIC_SHAPES_WAVETABLE;
  }
}

export function translateDelayType(input: string) {
  var delayStyle = 0.0;
  switch (input) {
    case 'NORMAL':
      delayStyle = 0.0;
      break;
    case 'PING_PONG':
      delayStyle = 2.0;
      break;
    case 'TAP_DELAY':
      delayStyle = 1.0;
      break;
    default:
      delayStyle = 0.0;
      break;
  }
  return delayStyle;
}

export function translateDistortionType(input: string) {
  var distortionType = 0.0;
  switch (input) {
  case 'SOFT_CLIP':
    distortionType = 0.0;
    break;
  case 'HARD_CLIP':
    distortionType = 1.0;
    break;
  case 'SINE_FOLD':
    distortionType = 3.0;
    break;
  case 'LINEAR_FOLD':
    distortionType = 2.0;
    break;
  case 'DOWN_SAMPLE':
    distortionType = 5.0;
    break;
  default:
    distortionType = 0.0;
    break;
  }
  return distortionType;
}

export function translateDistortionFilterOrder(input: string) {
  var order = 0.0;
  switch (input) {
    case 'OFF':
      order = 0.0;
      break;
    case 'PRE':
      order = 1.0;
      break;
    case 'POST':
      order = 2.0;
      break;
    default:
      order = 0.0;
      break;
  }
  return order;
}

export function translateCompressorEnabledBands(input: string) {
  var bands = 0.0;
  switch (input) {
    case 'MULTI_BAND':
      bands = 0.0;
      break;
    case 'SINGLE_BAND':
      bands = 3.0;
      break;
    default:
      bands = 0.0;
      break;
  }
  return bands;
}

export function translateEqualizerType(input: string) {
  var eqType = 0.0;
  switch (input) {
    case 'SHELF':
      eqType = 0.0;
      break;
    case 'PASS':
      eqType = 1.0;
      break;
    default:
      eqType = 0.0;
      break;
  }
  return eqType;
}
