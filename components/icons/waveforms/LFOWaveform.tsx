import React from 'react';
import SawUp from '@/components/icons/waveforms/SawUp';
import SawDown from '@/components/icons/waveforms/SawDown';
import Triangle from '@/components/icons/waveforms/Triangle';
import Square from '@/components/icons/waveforms/Square';
import Sine from '@/components/icons/waveforms/Sine';

const LFOWaveform = ({shape}: {shape: string}) => {
  switch (shape) {
    case 'SAW_UP':
      return <SawUp className="w-full h-full"/>;
    case 'SAW_DOWN':
      return <SawDown className="w-full h-full"/>;
    case 'SQUARE':
      return <Square className="w-full h-full"/>;
    case 'SINE':
      return <Sine className="w-full h-full"/>;
    case 'TRIANGLE':
      return <Triangle className="w-full h-full"/>;
    default:
      return <Triangle className="w-full h-full"/>;
  }
  //const maxHeight = 200;
  //const maxWidth = 300;
  /*
  return (
    <svg
      viewBox={`0 0 ${maxWidth} ${maxHeight}`}
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <path d="M 0,200 L 150,0 L 300,200"/>
    </svg>
  );

   */

}

export default LFOWaveform;