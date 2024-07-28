import React from 'react';
import SubModule from './sub-module';
import NoiseModule from './noise-module';
import OscillatorModule from './oscillator-module';
import FilterModule from './filter-module';

const SerumInterface: React.FC = () => (
  <div className="bg-gray-900 p-4">
    <div className="flex">
      <div className="w-1/4 pr-2">
        <SubModule />
        <NoiseModule />
      </div>
      <div className="w-1/2 px-2">
        <OscillatorModule title="OSC A" wavetable="Fake Organ" />
        <OscillatorModule title="OSC B" wavetable="Lay Me Down" />
      </div>
      <div className="w-1/4 pl-2">
        <FilterModule />
      </div>
    </div>
  </div>
);

export default SerumInterface;