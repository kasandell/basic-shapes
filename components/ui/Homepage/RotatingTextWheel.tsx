
"use client"
import React, { useState, useEffect } from 'react';
import './RotatingTextWheel.module.css'

const RotatingTextWheel = ({ strings }: {strings: string[]}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % strings.length);
    }, 5000); // Change text every 5 seconds

    return () => clearInterval(interval);
  }, [strings.length]);

  return (
    <div className="w-full h-auto min-w-1/2 md:h-16 flex items-center justify-center">
      <div className="w-full md:w-1/2 flex flex-col lg:flex-row items-begin pl-8 lg:pl-0 lg:items-center justify-center">
      <p className="text-2xl font-bold mr-2 whitespace-nowrap inline-block">Let's make</p>
      <div
        className="min-h-16 sm:min-h-8 min-w-1/2 h-auto md:h-8 w-full lg:w-1/2 overflow-hidden relative w-full">
        {strings.map((text, index) => (
          <div
            key={index}
            className={`absolute transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? 'translate-y-0 opacity-100'
                : index === (currentIndex + 1) % strings.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'
            }`}
          >
            <p className="text-2xl font-bold break-words text-wrap whitespace-normal inline-block">{text}</p>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default RotatingTextWheel;
