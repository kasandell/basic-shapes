import React from 'react';


export interface EnvelopeWaveformProps {
  attack: number
  hold: number;
  decay: number;
  sustain: number;
  release: number;
}

function scaleX(value: number, maxWidth: number = 32000 * 2) {
  return Math.log(1 + value) / Math.log(1+maxWidth);
}
const EnvelopeWaveform = ({attack, hold, decay, sustain, release, ...props}: EnvelopeWaveformProps) => {
  console.log(props);
  const maxDist = Math.log(32000 * 2);
  const maxHeight = 200;
  const maxWidth = 300;
  const [startX, startY] = [scaleX(0) * maxWidth, maxHeight];
  const [attackX, attackY] = [scaleX(startX + attack) * maxWidth, startY - maxHeight];
  const [holdX, holdY] = [attackX + scaleX(hold) * maxWidth, attackY];
  const [decayX, decayY] = [holdX + scaleX(decay) * maxWidth, maxHeight - ((sustain / 100) * maxHeight)]; // TODO: sustain should be a pct
  const [midpointDecayX, midpointDecayY] = [holdX, decayY];
  const [releaseX, releaseY] = [decayX + scaleX(release) * maxWidth, maxHeight];
  const [midpointReleaseX, midpointReleaseY] = [decayX, releaseY];
  return (
    <svg
      viewBox={`0 0 ${maxWidth} ${maxHeight}`}
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      //{...props}
      //className="stroke-2"
    >
      <path d={`
        M ${startX},${startY} L ${attackX},${attackY}
        L ${holdX},${holdY}  
        Q ${midpointDecayX},${midpointDecayY} ${decayX},${decayY}
        Q ${midpointReleaseX},${midpointReleaseY} ${releaseX},${releaseY}
        `} />
    </svg>
  );

}

export default EnvelopeWaveform;
