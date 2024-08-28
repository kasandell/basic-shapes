// pages/index.js
import Head from 'next/head'
import dynamic from 'next/dynamic'
import React from 'react';
import HomepageContent from '@/components/ui/Homepage/HomepageContent';
import HowToUsePage from '@/components/ui/Homepage/HowToUse';
import BottomOfHomePage from '@/components/ui/Homepage/BottomOfHomePage';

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
    <div className="w-full h-auto md:h-full">
      <div className="relative w-full h-auto md:h-1/3">
        <div className="w-full h-full">
          <AnimatedWaveform />
        </div>
        <div className="absolute inset-0 z-10 h-full">
          <div className="flex flex-col h-full">
            <HomepageContent />
          </div>
        </div>
      </div>
      <div className="w-full h-auto md:h-1/3">
        <HowToUsePage />
      </div>
      <div className="w-full h-auto md:h-1/5">
        <BottomOfHomePage />
      </div>
    </div>
  )
}
