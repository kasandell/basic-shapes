import { LfoSettings } from '@/components/synths/vital/config';

export const TRIANGLE_LFO: LfoSettings = {
  name: "Triangle",
  num_points: 3,
  points: [
    0.0,
    1.0,
    0.5,
    0.0,
    1.0,
    1.0
  ],
  powers: [
    0.0,
    0.0,
    0.0
  ],
  smooth: false
};

export const SAW_DOWN_LFO: LfoSettings = {
  name: "Saw Down",
  num_points: 3,
  points: [
    0.0,
    0.0,
    1.0,
    1.0,
    1.0,
    0.0
  ],
  powers: [
    0.0,
    0.0,
    0.0
  ],
  smooth: false
};

export const SAW_UP_LFO: LfoSettings = {
  name: "Saw Up",
  num_points: 3,
  points: [
  0.0,
  1.0,
  1.0,
  0.0,
  1.0,
  1.0
],
  powers: [
  0.0,
  0.0,
  0.0
],
  smooth: false
}

export const SINE_LFO: LfoSettings = {
  name: "Sin",
  num_points: 3,
  points: [
    0.0,
    1.0,
    0.5,
    0.0,
    1.0,
    1.0
  ],
  powers: [
    0.0,
    0.0,
    0.0
  ],
  smooth: true
}

export const SQUARE_LFO: LfoSettings = {
  name: "Square",
  num_points: 5,
  points: [
    0.0,
    1.0,
    0.0,
    0.0,
    0.5,
    0.0,
    0.5,
    1.0,
    1.0,
    1.0
  ],
  powers: [
    0.0,
    0.0,
    0.0,
    0.0,
    0.0
  ],
  smooth: false
}