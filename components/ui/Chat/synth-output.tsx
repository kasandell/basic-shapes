import { SynthType } from '@/constants/synth-type';
import SerumInterface from '@/components/synths/serum/serum-interface';
import { SerumConfig } from '@/components/synths/serum/config';

export async function SynthOutput({synth, output}: {
  synth: SynthType,
  output: SerumConfig
}) {
  return (
    <div className="flex flex-col items-center justify-center">
      <h2>{synth}</h2>
      <SerumInterface config={output} />
    </div>
  )
}
