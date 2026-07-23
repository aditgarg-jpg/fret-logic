import { useState, useEffect } from 'react';
import { chordDictionary } from '../data/chords';

export default function ChordGame({ onSelectVoicing, onToggleReveal }) {
  const [currentChord, setCurrentChord] = useState(null);
  const [currentVoicing, setCurrentVoicing] = useState(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [score, setScore] = useState(0);

  // Flatten all voicings into a single playable list
  const allVoicings = chordDictionary.flatMap((chord) =>
    chord.voicings.map((v) => ({ ...v, chordName: chord.name }))
  );

  const pickRandomChord = () => {
    const random = allVoicings[Math.floor(Math.random() * allVoicings.length)];
    setCurrentVoicing(random);
    setIsRevealed(false);
    onToggleReveal(false);
    onSelectVoicing(random);
  };

  useEffect(() => {
    pickRandomChord();
  }, []);

  const handleReveal = () => {
    setIsRevealed(true);
    onToggleReveal(true);
  };

  const handleNext = (gotItRight) => {
    if (gotItRight) setScore((prev) => prev + 1);
    pickRandomChord();
  };

  if (!currentVoicing) return null;

  return (
    <div style={{ backgroundColor: '#0f172a', color: 'white', padding: '20px', borderRadius: '10px', marginTop: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>🧩 Blind Chord Finder Challenge</h3>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#38bdf8' }}>Score: {score}</span>
      </div>

      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <p style={{ color: '#94a3b8', margin: '0 0 5px 0' }}>Can you find this chord shape on your neck?</p>
        <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#facc15' }}>
          {currentVoicing.chordName}
        </div>
        <p style={{ color: '#38bdf8', fontSize: '16px', marginTop: '5px' }}>
          Shape: <strong>{currentVoicing.name}</strong>
        </p>

        {/* Fingering Details Revealed */}
        {isRevealed ? (
          <div style={{ backgroundColor: '#1e293b', padding: '15px', borderRadius: '8px', marginTop: '15px', border: '1px solid #4ade80' }}>
            <p style={{ color: '#4ade80', fontWeight: 'bold', margin: '0 0 5px 0' }}>💡 Fingering Solution Revealed on Fretboard!</p>
            <p style={{ margin: 0, fontSize: '14px', color: '#cbd5e1' }}>{currentVoicing.description}</p>
            <div style={{ marginTop: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => handleNext(true)}
                style={{ padding: '10px 20px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                ✅ Got It Right! (+1)
              </button>
              <button
                onClick={() => handleNext(false)}
                style={{ padding: '10px 20px', backgroundColor: '#64748b', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
              >
                Next Chord
              </button>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '20px' }}>
            <button
              onClick={handleReveal}
              style={{ padding: '12px 24px', backgroundColor: '#eab308', color: '#0f172a', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
            >
              👁️ Reveal Fingering & Check My Work
            </button>
          </div>
        )}
      </div>
    </div>
  );
}