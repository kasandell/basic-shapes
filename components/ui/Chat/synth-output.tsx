import { SynthType } from '@/constants/synth-type';
import SerumInterface from '@/components/synths/serum/serum-interface';
import { SerumConfig } from '@/components/synths/serum/config';
/*
import path from 'path';

// force data to be available
export async function getStaticProps() {
  //const data = //getYamlData('data/config.yaml');
  path.resolve("data");
  return {
    props: {}
  };
}
*/

export function SynthOutput({synth, output}: {
  synth: SynthType,
  output: SerumConfig
}) {
  //<h2>{synth}</h2>
  return (
    <div
      className="relative flex flex-col mx-32 grow flex-col overflow-hidden bg-background px-32 sm:rounded-md sm:border sm:px-32">
      <SerumInterface config={output} />
    </div>
  )
}