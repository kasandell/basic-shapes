import Card from '@/components/ui/Card';
import CreateCard from './cards/CreateCard';
import LoadCard from '@/components/ui/Homepage/cards/LoadCard';
import PlayCard from '@/components/ui/Homepage/cards/PlayCard';

export default async function HowToUsePage() {
  return (
    <div className="w-full h-full flex flex-col justify-center">
      <div className="w-full h-full flex flex-row items-center justify-evenly">
        <div className="w-1/5">
          <h2 className="text-4xl font-bold mb-6">How it Works</h2>
        </div>
        <div className="w-1/5"/>
        <div className="w-1/5"/>
      </div>
      <div className="w-full h-full flex flex-row items-center justify-evenly">
      <div className="w-1/5">
        <Card title="Create">
          <CreateCard/>
        </Card>
      </div>

      <div className="w-1/5">
        <Card title="Load">
          <LoadCard/>
        </Card>
      </div>

      <div className="w-1/5">
        <Card title="Use">
          <PlayCard/>
        </Card>
      </div>
    </div>
    </div>
  )
}
