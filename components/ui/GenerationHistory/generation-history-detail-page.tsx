import Generation from '@/types/generation';
import { SerumConfig } from '@/components/synths/serum/config';
import dynamic from 'next/dynamic';

const SerumInterface = dynamic(() => import('../../synths/serum/serum-interface'), { ssr: false })
export default async function GenerationDetailPage({generation}: {generation: Generation}) {

  // @ts-ignore
  const serumConfig: SerumConfig = generation.output;

  return (
    <div className="w-full h-full p-2">
      <SerumInterface config={serumConfig} />
    </div>
  );
}
