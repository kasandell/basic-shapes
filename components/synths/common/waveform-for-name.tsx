import React, { ReactNode } from 'react';
import Triangle from '@/components/icons/waveforms/Triangle'
import RoundRectangle from '@/components/icons/waveforms/RoundRectangle';
import Saw from '@/components/icons/waveforms/Saw';
import Pulse from '@/components/icons/waveforms/Pulse';
import Square from '@/components/icons/waveforms/Square';
import Sine from '@/components/icons/waveforms/Sine';
import BasicMini from '@/components/icons/waveforms/BasicMini';

const WaveformForName = ({name}: {name: string}) => {
  const twParams = "w-full h-full text-lime-300 stroke-2"
  const elems: {[id: string]: ReactNode} = {
    "SAW": <Saw className={twParams} />,
    "TRIANGLE": <Triangle className={twParams} />,
    "SINE": <Sine className={twParams} />,
    "ROUND_RECTANGLE": <RoundRectangle className={twParams} />,
    "PULSE": <Pulse className={twParams} />,
    "SQUARE": <Square className={twParams} />,
    "BASIC_MINI": <BasicMini className={twParams} />,
  }
  try {
    return elems[name]
  } catch (error) {
    console.error("Unrecognized waveform");
    console.error(error);
    return <div></div>
  }
}

export default WaveformForName;
