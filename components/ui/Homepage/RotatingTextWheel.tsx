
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
    /*
    <div className="w-full h-16 flex flex-row items-center justify-center ">
      <div className="w-1/2 h-full flex items-center justify-end">
        <p className="text-2xl font-bold mr-0.5 whitespace-nowrap inline-block">Let's make</p>
      </div>
      <div className="w-1/2 h-full flex items-center justify-start">
        <div
          className="h-8 overflow-hidden relative w-full">
          {strings.map((text, index) => (
            <div
              key={index}
              className={`absolute transition-all duration-1000 ease-in-out ${
                index === currentIndex
                  ? 'translate-y-0 opacity-100'
                  : index === (currentIndex + 1) % strings.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'
              }`}
            >
              <p className="ml-0.5 text-2xl font-bold whitespace-nowrap inline-block">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
     */

    <div className="w-full h-16 flex flex-1 items-center justify-center ">
      <div className="flex flex-row items-center justify-center w-1/3">
      <p className="text-2xl font-bold mr-2 whitespace-nowrap inline-block">Let's make</p>
      <div
        className="h-8 overflow-hidden relative w-full">
        {strings.map((text, index) => (
          <div
            key={index}
            className={`absolute transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? 'translate-y-0 opacity-100'
                : index === (currentIndex + 1) % strings.length ? '-translate-y-full opacity-0' : 'translate-y-full opacity-0'
            }`}
          >
            <p className="text-2xl font-bold whitespace-nowrap inline-block">{text}</p>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default RotatingTextWheel;