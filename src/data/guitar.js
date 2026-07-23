// Frequencies (Hz) for standard tuning open strings (E2, A2, D3, G3, B3, E4)
export const standardTuning = [
  { string: 6, note: 'E2', frequency: 82.41 },
  { string: 5, note: 'A2', frequency: 110.00 },
  { string: 4, note: 'D3', frequency: 146.83 },
  { string: 3, note: 'G3', frequency: 196.00 },
  { string: 2, note: 'B3', frequency: 246.94 },
  { string: 1, note: 'E4', frequency: 329.63 }
];

// Helper to calculate the frequency of any fret based on the open string
// Formula: OpenStringFreq * (2 ^ (fretNumber / 12))
export function getFretFrequency(openStringFreq, fretNumber) {
  return openStringFreq * Math.pow(2, fretNumber / 12);
}