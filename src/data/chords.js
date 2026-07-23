const ROOTS = [
  { name: 'C', s6: 8, s5: 3 },
  { name: 'C#', s6: 9, s5: 4 },
  { name: 'D', s6: 10, s5: 5 },
  { name: 'D#', s6: 11, s5: 6 },
  { name: 'E', s6: 0, s5: 7 },
  { name: 'F', s6: 1, s5: 8 },
  { name: 'F#', s6: 2, s5: 9 },
  { name: 'G', s6: 3, s5: 10 },
  { name: 'G#', s6: 4, s5: 11 },
  { name: 'A', s6: 5, s5: 0 },
  { name: 'A#', s6: 6, s5: 1 },
  { name: 'B', s6: 7, s5: 2 }
];

const OPEN_CHORDS = {
  'C-Major': { name: 'Open C', frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], barre: null, description: 'Standard open C major chord.' },
  'A-Minor': { name: 'Open Am', frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], barre: null, description: 'Standard open A minor chord.' },
  'G-Major': { name: 'Open G', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], barre: null, description: 'Standard open G major chord.' },
  'E-Major': { name: 'Open E', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], barre: null, description: 'Standard open E major chord.' },
  'E-Minor': { name: 'Open Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], barre: null, description: 'Standard open E minor chord.' },
  'D-Major': { name: 'Open D', frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], barre: null, description: 'Standard open D major triangle shape.' },
  'D-Minor': { name: 'Open Dm', frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], barre: null, description: 'Standard open D minor shape.' },
  'A-Major': { name: 'Open A', frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], barre: null, description: 'Standard open A major shape.' }
};

export const generateChordDictionary = () => {
  const dict = [];

  const QUALITIES = [
    { id: 'Major', label: 'Major' },
    { id: 'Minor', label: 'Minor' },
    { id: '7', label: '7 (Dominant)' },
    { id: 'maj7', label: 'Maj7' },
    { id: 'm7', label: 'm7 (Min 7)' },
    { id: 'sus4', label: 'Sus4' },
    { id: '5', label: 'Power Chord (5)' }
  ];

  ROOTS.forEach((rootObj) => {
    QUALITIES.forEach((q) => {
      const chordName = `${rootObj.name} ${q.label}`;
      const voicings = [];

      const openKey = `${rootObj.name}-${q.id}`;
      if (OPEN_CHORDS[openKey]) {
        voicings.push(OPEN_CHORDS[openKey]);
      }

      const r6 = rootObj.s6;
      if (q.id === 'Major') {
        voicings.push({
          name: `6th String Root (${r6 === 0 ? 'Open E' : 'Fret ' + r6 + ' Barre'})`,
          frets: [r6, r6+2, r6+2, r6+1, r6, r6],
          fingers: r6 === 0 ? [0, 2, 3, 1, 0, 0] : [1, 3, 4, 2, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `E-shape major voicing rooted at fret ${r6} on low E.`
        });
      } else if (q.id === 'Minor') {
        voicings.push({
          name: `6th String Root (${r6 === 0 ? 'Open Em' : 'Fret ' + r6 + ' Barre'})`,
          frets: [r6, r6+2, r6+2, r6, r6, r6],
          fingers: r6 === 0 ? [0, 2, 3, 0, 0, 0] : [1, 3, 4, 1, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `Em-shape minor voicing rooted at fret ${r6} on low E.`
        });
      } else if (q.id === '7') {
        voicings.push({
          name: `6th String Root (Fret ${r6})`,
          frets: [r6, r6+2, r6, r6+1, r6, r6],
          fingers: [1, 3, 1, 2, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `Dominant 7th shape on 6th string root.`
        });
      } else if (q.id === 'maj7') {
        voicings.push({
          name: `6th String Root (Fret ${r6})`,
          frets: [r6, r6+2, r6+1, r6+1, r6, r6],
          fingers: [1, 3, 2, 2, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `Major 7th shape on 6th string root.`
        });
      } else if (q.id === 'm7') {
        voicings.push({
          name: `6th String Root (Fret ${r6})`,
          frets: [r6, r6+2, r6, r6, r6, r6],
          fingers: [1, 3, 1, 1, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `Minor 7th shape on 6th string root.`
        });
      } else if (q.id === 'sus4') {
        voicings.push({
          name: `6th String Root (Fret ${r6})`,
          frets: [r6, r6+2, r6+2, r6+2, r6, r6],
          fingers: [1, 3, 4, 4, 1, 1],
          barre: r6 > 0 ? { fret: r6, startString: 6, endString: 1, finger: 1 } : null,
          description: `Sus4 shape on 6th string root.`
        });
      } else if (q.id === '5') {
        voicings.push({
          name: `6th String Power Chord (Fret ${r6})`,
          frets: [r6, r6+2, r6+2, -1, -1, -1],
          fingers: [1, 3, 4, 0, 0, 0],
          barre: null,
          description: `Standard 3-string rock power chord on Low E.`
        });
      }

      const r5 = rootObj.s5;
      if (q.id === 'Major') {
        voicings.push({
          name: `5th String Root (${r5 === 0 ? 'Open A' : 'Fret ' + r5 + ' Barre'})`,
          frets: [-1, r5, r5+2, r5+2, r5+2, r5],
          fingers: r5 === 0 ? [0, 0, 1, 2, 3, 0] : [0, 1, 2, 3, 4, 1],
          barre: r5 > 0 ? { fret: r5, startString: 5, endString: 1, finger: 1 } : null,
          description: `A-shape major voicing rooted at fret ${r5} on A string.`
        });
      } else if (q.id === 'Minor') {
        voicings.push({
          name: `5th String Root (${r5 === 0 ? 'Open Am' : 'Fret ' + r5 + ' Barre'})`,
          frets: [-1, r5, r5+2, r5+2, r5+1, r5],
          fingers: r5 === 0 ? [0, 0, 2, 3, 1, 0] : [0, 1, 3, 4, 2, 1],
          barre: r5 > 0 ? { fret: r5, startString: 5, endString: 1, finger: 1 } : null,
          description: `Am-shape minor voicing rooted at fret ${r5} on A string.`
        });
      } else if (q.id === '7') {
        voicings.push({
          name: `5th String Root (Fret ${r5})`,
          frets: [-1, r5, r5+2, r5, r5+2, r5],
          fingers: [0, 1, 3, 1, 4, 1],
          barre: r5 > 0 ? { fret: r5, startString: 5, endString: 1, finger: 1 } : null,
          description: `A7-shape dominant 7th on 5th string root.`
        });
      } else if (q.id === 'maj7') {
        voicings.push({
          name: `5th String Root (Fret ${r5})`,
          frets: [-1, r5, r5+2, r5+1, r5+2, r5],
          fingers: [0, 1, 3, 2, 4, 1],
          barre: r5 > 0 ? { fret: r5, startString: 5, endString: 1, finger: 1 } : null,
          description: `Major 7th shape on 5th string root.`
        });
      } else if (q.id === 'm7') {
        voicings.push({
          name: `5th String Root (Fret ${r5})`,
          frets: [-1, r5, r5+2, r5, r5+1, r5],
          fingers: [0, 1, 3, 1, 2, 1],
          barre: r5 > 0 ? { fret: r5, startString: 5, endString: 1, finger: 1 } : null,
          description: `Minor 7th shape on 5th string root.`
        });
      } else if (q.id === '5') {
        voicings.push({
          name: `5th String Power Chord (Fret ${r5})`,
          frets: [-1, r5, r5+2, r5+2, -1, -1],
          fingers: [0, 1, 3, 4, 0, 0],
          barre: null,
          description: `Standard 3-string rock power chord on A string.`
        });
      }

      dict.push({
        name: chordName,
        root: rootObj.name,
        quality: q.id,
        voicings: voicings
      });
    });
  });

  return dict;
};

export const chordDictionary = generateChordDictionary();