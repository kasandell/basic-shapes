'use client'
import { createClient } from '@/utils/supabase/server';
import { getGenerationCredits } from '@/utils/supabase/queries';

export default function GenerationCounter({credits}: {credits: number}) {

  return (
    <div  className="flex flex-col justify-center items-center">
      <p>{credits} credits</p>
    </div>
  )
}