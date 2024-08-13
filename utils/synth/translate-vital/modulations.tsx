import { ConfigurableValue } from '@/components/synths/serum/config';
import { IntermediateModulation } from '@/utils/synth/translate-vital/types';

export function handlePossibleModulation(key: string, destination: string, value: ConfigurableValue) {
  var modulations: IntermediateModulation[] = []
  if (value === undefined || value === null) {
    console.warn(`null configurable value on key ${key} destination ${destination}`);
    return modulations;
  }
  if (value.lfoMod) {
    let im: IntermediateModulation = {
      destination: destination,
      source: value.lfoMod.lfo.toLowerCase(),
      amount: value.lfoMod.amount
    }
    modulations.push(im);
  }
  if (value.envMod) {
    let im: IntermediateModulation = {
      destination: destination,
      source: value.envMod.envelope.toLowerCase(),
      amount: value.envMod.amount
    }
    modulations.push(im)
  }
  return modulations;
}