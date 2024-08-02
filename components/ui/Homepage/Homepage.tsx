// pages/index.js
import Head from 'next/head'
import dynamic from 'next/dynamic'
import React from 'react';
import HomepageContent from '@/components/ui/Homepage/HomepageContent';

const AnimatedWaveform = dynamic(() => import('./AnimatedWaveform'), { ssr: false })
const RotatingTextWheel = dynamic(() => import('./RotatingTextWheel'), { ssr: false })

const strings = [
  "a thumping, funky house bass",
  "light, airy chord pads",
  "a gritty 808 bass",
  "a plucky synth for arpeggiated notes"
]

export default async function Homepage() {
  return (
    <div className = "w-full h-screen">
    <div className="relative">
      <div className="w-full h-screen">
        <AnimatedWaveform />
      </div>
      <div className="absolute inset-0 z-10">
        <div className="flex flex-col">
          <HomepageContent />
          <RotatingTextWheel strings={strings} />
        </div>
      </div>
    </div>
    </div>
  )
}