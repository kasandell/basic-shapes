import React from 'react';

const LFOWaveform = () => {
  const maxHeight = 200;
  const maxWidth = 300;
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

}

export default LFOWaveform;