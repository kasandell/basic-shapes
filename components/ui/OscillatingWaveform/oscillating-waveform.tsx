'use client'
import React, { useState } from 'react';

const OscillatingWaveform = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Define different initial heights and animation delays for each bar
  //`${Math.floor(Math.random() * 100)}%`
  const bars = [
    { initialHeight: '25%', delay: '0s' },
    { initialHeight: '50%', delay: '0.1s' },
    { initialHeight: '75%', delay: '0.2s' },
    { initialHeight: '100%', delay: '0.3s' },
    { initialHeight: '50%', delay: '0.4s' },
    { initialHeight: '75%', delay: '0.5s' },
  ];

  return (
    <div
      className="flex items-center justify-center space-x-1 w-24 h-24 py-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {bars.map((bar, index) => (
        <div
          key={index}
          className="w-2 bg-zinc-600 rounded-md transition-all duration-300 ease-in-out"
          style={{
            height: bar.initialHeight,
            animation: isHovered
              ? `waveform 0.5s ease-in-out infinite alternate ${bar.delay}`
              : 'none',
          }}
        ></div>
      ))}
      <style jsx>{`
        @keyframes waveform {
          0% { transform: scaleY(1); }
          100% { transform: scaleY(0.6); }
        }
      `}</style>
    </div>
  );
};

export default OscillatingWaveform;