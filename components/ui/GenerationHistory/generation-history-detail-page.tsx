import Generation from '@/types/generation';
import { SerumConfig } from '@/components/synths/serum/config';
import dynamic from 'next/dynamic';
import { Json } from '@/types_db';

const SerumInterface = dynamic(() => import('../../synths/serum/serum-interface'), { ssr: false })
export default async function GenerationDetailPage({generation}: {generation: Generation}) {

  const serumConfig: SerumConfig = JSON.parse(generation.output);

  return (
    <div className="w-full h-full p-2">
      <SerumInterface config={serumConfig} />
    </div>
  );
}
