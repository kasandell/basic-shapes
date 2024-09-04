import Generation from '@/types/generation';
import { SerumConfig } from '@/components/synths/serum/config';
import dynamic from 'next/dynamic';
import { Json } from '@/types_db';
import VitalInterface from '@/components/synths/vital/vital-interface';
import Button from '@/components/ui/Button';
import {DownloadSimple} from '@phosphor-icons/react/dist/ssr/DownloadSimple'

const SerumInterface = dynamic(() => import('../../synths/serum/serum-interface'), { ssr: false })
export default async function GenerationDetailPage({generation}: {generation: Generation}) {

  const serumConfig: SerumConfig = JSON.parse(generation.output);

  return (
    <div className="w-full h-full p-2">
      <div className="flex flex-col">
        <div className="w-full h-full flex flex-col md:flex-row items-center justify-evenly">
          <div className="w-full flex items-center justify-center">
            <h2 className="text-2xl font-bold mb-6">{generation.prompt}</h2>
          </div>
        </div>
        <div className="flex items-center justify-center py-2">
          <a href={`/api/vital/${generation.public_id}/`}>
            <Button>
              <DownloadSimple size={32} />
              <span className="pl-2">
              Download Vital Approximation
              </span>
            </Button>
          </a>
        </div>

        <div className="p-4">
          <SerumInterface config={serumConfig} />
        </div>
      </div>
    </div>
  );
}
