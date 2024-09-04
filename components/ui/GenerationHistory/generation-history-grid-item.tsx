import Generation from '@/types/generation';
import Link from 'next/link';
import { Equalizer } from '@phosphor-icons/react/dist/ssr/Equalizer'

export default async function GenerationHistoryGridItem({generation}: {generation: Generation}) {

  const formattedDate = new Date(generation.dt_created).toLocaleDateString('en-US', {year: '2-digit', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true})//, { year: '2-digit', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true });

  return (
    <Link href={`/generations/${generation.public_id}`}>
    <div className="w-full h-full border border-zinc-600 rounded-lg shadow-lg flex flex-col items-center justify-center">
      <p className="text-md m-2">{generation.prompt}</p>
      <Equalizer size={64} className="text-zinc-500"/>
      <p className="text-md m-2 text-zinc-500">{formattedDate}</p>
    </div>
    </Link>
  )
}
