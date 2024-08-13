import { SynthType } from '@/constants/synth-type';
import SerumInterface from '@/components/synths/serum/serum-interface';
import { SerumConfig } from '@/components/synths/serum/config';

export function SynthOutput({synth, output}: {
  synth: SynthType,
  output: SerumConfig
}) {
  //<h2>{synth}</h2>
  //className="relative flex flex-col mx-32 grow flex-col overflow-hidden bg-background px-32 sm:rounded-md sm:border sm:px-32">
  return (
    <div className="flex flex-col mx-32 px-32 py-4 bg-background rounded-md">
      <SerumInterface config={output} />
    </div>
  )
}