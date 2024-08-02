"use server"
import React from 'react';
import RotatingTextWheel from '@/components/ui/Homepage/RotatingTextWheel';
const strings = [
  "a thumping, funky house bass",
  "light, airy chord pads",
  "a gritty 808 bass",
  "a plucky synth for arpeggiated notes"
]


export default async function HomepageContent() {
  return (
    <div className="w-full h-screen bg-black bg-opacity-10">
      <div className="flex flex-col min-h-screen justify-center items-center">
        <h2 className="text-4xl font-bold mb-6">Create Professional Wavetable Synthesizers</h2>
        <p className="text-xl mb-6">Empower your music production with cutting-edge wavetable synthesis. Design, edit,
          and export high-quality wavetables with ease.</p>
        <div className="w-full h-8 flex justify-center items-center">
          <RotatingTextWheel strings={strings} />
        </div>
      </div>
    </div>
  )

}