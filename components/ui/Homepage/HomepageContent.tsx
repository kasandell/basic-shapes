"use server"
import React from 'react';
import RotatingTextWheel from '@/components/ui/Homepage/RotatingTextWheel';
const strings = [
  "a thumping, funky house bass",
  "light, airy chord pads",
  "a gritty 808 bass",
  "a plucky arpeggiated synth",
  "ambient atmospheric pads",
  "an edgy UK garage bass",
  "a bit-crushed compressed piano",
]


export default async function HomepageContent() {
  return (
    <div className="w-full h-full bg-black bg-opacity-10">
      <div className="flex flex-col min-h-full justify-center items-center">
        <h2 className="text-4xl font-bold mb-6"></h2>
        <p className="text-xl mb-6"></p>
        <div className="w-full min-h-8 h-auto flex justify-center items-center">
          <RotatingTextWheel strings={strings} />
        </div>
      </div>
    </div>
  )

}
