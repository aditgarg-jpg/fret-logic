import { useState, useEffect } from 'react';

const targetNotes = [
  { note: 'E2', string: 6, fret: 0, targetFreq: 82.41 },
  { note: 'G2', string: 6, fret: 3, targetFreq: 98.00 },
  { note: 'A2', string: 5, fret: 0, targetFreq: 110.00 },
  { note: 'C3', string: 5, fret: 3, targetFreq: 130.81 },
  { note: 'D3', string: 4, fret: 0, targetFreq: 146.83 },
  { note: 'E3', string: 4, fret: 2, targetFreq: 164.81 },
  { note: 'G3', string: 3, fret: 0, targetFreq: 196.00 },
  { note: 'B3', string: 2, fret: 0, targetFreq: 246.94 },
  { note: 'C4', string: 2, fret: 1, targetFreq: 261.63 },
  { note: 'E4', string: 1, fret: 0, targetFreq: 329.63 }
];

export default function NoteGame({ detectedFreq }) {
  const [currentTarget, setCurrentTarget] = useState(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('waiting'); // 'waiting', 'success'
  const [showHint, setShowHint] = useState(false);

  const pickRandomNote = () => {
    const random = targetNotes[Math.floor(Math.random() * targetNotes.length)];
    setCurrentTarget(random);
    setStatus('waiting');
    setShowHint(false);
  };

  useEffect(() => {
    if (!currentTarget) {
      pickRandomNote();
    }
  }, []);

  useEffect(() => {
    if (!currentTarget || !detectedFreq || detectedFreq === -1) return;

    const margin = currentTarget.targetFreq * 0.035;
    if (Math.abs(detectedFreq - currentTarget.targetFreq) < margin) {
      setStatus('success');
      setScore((prev) => prev + 1);
      setTimeout(() => {
        pickRandomNote();
      }, 1200);
    }
  }, [detectedFreq, currentTarget]);

  return (
    <div style={{ backgroundColor: '#0f172a', color: 'white', padding: '20px', borderRadius: '10px', marginTop: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>🎯 Note Hunter Game</h3>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#38bdf8' }}>Score: {score}</span>
      </div>

      {currentTarget && (
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <p style={{ color: '#94a3b8', margin: '0 0 5px 0' }}>Target Prompt:</p>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#facc15' }}>
            Play note <span style={{ color: '#4ade80' }}>{currentTarget.note}</span>
          </div>

          <div style={{ marginTop: '12px', minHeight: '30px' }}>
            {showHint ? (
              <p style={{ color: '#38bdf8', fontSize: '15px', fontWeight: 'bold', margin: 0 }}>
                💡 Location: String {currentTarget.string}, Fret {currentTarget.fret === 0 ? 'Open' : currentTarget.fret}
              </p>
            ) : (
              <button
                onClick={() => setShowHint(true)}
                style={{
                  backgroundColor: 'transparent',
                  color: '#94a3b8',
                  border: '1px dashed #64748b',
                  padding: '4px 12px',
                  borderRadius: '15px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                ❓ Give Up / Show Location
              </button>
            )}
          </div>

          <div style={{ marginTop: '15px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {status === 'success' ? (
              <span style={{ backgroundColor: '#22c55e', color: 'white', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold' }}>
                🎉 Perfect! Correct Note!
              </span>
            ) : (
              <span style={{ color: '#94a3b8' }}>Listening for your guitar...</span>
            )}
          </div>
        </div>
      )}

      <button
        onClick={pickRandomNote}
        style={{ width: '100%', padding: '10px', backgroundColor: '#334155', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Skip Note
      </button>
    </div>
  );
}