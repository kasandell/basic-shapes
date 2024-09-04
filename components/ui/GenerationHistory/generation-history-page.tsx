import Generation from '@/types/generation';
import GenerationHistoryGridItem from '@/components/ui/GenerationHistory/generation-history-grid-item';

export default async function GenerationHistoryPage({generations}: {generations: Generation[]}) {
  return (
    <div  className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mx-6">
      {generations.map((el) => {
        return <div className="w-full h-full" key={el.public_id}>
          <GenerationHistoryGridItem generation={el} />
        </div>
      })}
    </div>
  )
}
