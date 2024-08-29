import HowToUsePage from '@/components/ui/Homepage/HowToUse';
import BottomOfHomePage from '@/components/ui/Homepage/BottomOfHomePage';
import React from 'react';


export default async function About() {
  return (
    <section className="bg-black">
      <div className="flex flex-col items-center justify-center max-w-6xl px-4 py-8 mx-auto sm:py-24 sm:px-6 lg:px-8">
        <div className="sm:flex sm:flex-col sm:align-center justify-start items-start">
          <h1 className="text-4xl font-extrabold text-white sm:text-center sm:text-6xl pb-6">
            Basic Shapes
          </h1>
          <p className="text-xl">Basic Shapes takes one of the most obscure parts of music production - sound design,
            and makes it easier. Using our technology, its easy to go from describing a sound you like, to a workable
            plugin file in seconds.</p>
        </div>

      </div>
      <div className="w-full h-auto md:h-1/3">
        <HowToUsePage />
      </div>
      <div className="w-full h-auto md:h-1/5">
        <BottomOfHomePage />
      </div>
    </section>
  );
}
