"use client"
import Button from '@/components/ui/Button';
//import { router } from 'next/client';
import { redirect, useRouter } from 'next/navigation';

export default async function BottomOfHomePage() {
  const router = useRouter();
  return (
    <div className="w-full h-auto flex flex-col justify-center pt-2">
      <div className="w-full flex items-center justify-center">
        <h2 className="text-2xl font-semibold mb-6">No more youtube tutorials. No more packs.</h2>
      </div>
      <div className="w-full flex items-center justify-center">
        <form
          noValidate={true}
          onSubmit={(e) => {
            e.preventDefault();
            router.push('/signin/signup')
          }}
        >
          <Button variant="slim">
            <p className="text-lg">Start generating for free today</p>
          </Button>
        </form>
      </div>
    </div>
)
}
