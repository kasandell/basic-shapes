import React from 'react';

const EmptyEnvelopeWaveform = ({...props}) => {
  const maxHeight = 200;
  const maxWidth = 300;
  return (
    <svg
      viewBox={`0 0 ${maxWidth} ${maxHeight}`}
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      //{...props}
      className="w-full h-full"
    >
    </svg>
  );

}

export default EmptyEnvelopeWaveform;
