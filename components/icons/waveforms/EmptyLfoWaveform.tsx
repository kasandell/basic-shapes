import React from 'react';

const EmptyEnvelopeWaveform = () => {
  const maxHeight = 100;
  const maxWidth = 200;
  return (
    <svg
      viewBox={`0 0 ${maxWidth} ${maxHeight}`}
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
    </svg>
  );

}

export default EmptyEnvelopeWaveform;