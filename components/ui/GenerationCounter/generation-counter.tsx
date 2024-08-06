'use client'
import { CoinVertical } from '@phosphor-icons/react';

export default function GenerationCounter({credits}: {credits: number}) {

  return (
    <div  className="flex flex-row justify-center items-center">
      {credits}
      <CoinVertical size={16} />
    </div>
  )
}