import { standardTuning, getFretFrequency } from '../data/guitar';

export default function Fretboard({ detectedFreq, activeChordVoicing, showFingering = true }) {
  const numFrets = 12;

  const isMatch = (targetFreq) => {
    if (!detectedFreq || detectedFreq === -1) return false;
    const margin = targetFreq * 0.03;
    return Math.abs(detectedFreq - targetFreq) < margin;
  };

  const getChordDataForString = (stringNum) => {
    if (!activeChordVoicing || !showFingering) return { fret: null, finger: null };
    const indexMap = { 6: 0, 5: 1, 4: 2, 3: 3, 2: 4, 1: 5 };
    const idx = indexMap[stringNum];
    return {
      fret: activeChordVoicing.frets[idx],
      finger: activeChordVoicing.fingers ? activeChordVoicing.fingers[idx] : null
    };
  };

  return (
    <div style={{ backgroundColor: '#3f2817', padding: '20px', borderRadius: '10px', overflowX: 'auto', position: 'relative' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '800px' }}>
        {[...standardTuning].reverse().map((stringData) => {
          const { fret: chordFret, finger } = getChordDataForString(stringData.string);

          return (
            <div key={stringData.string} style={{ display: 'flex', alignItems: 'center' }}>
              {/* String label & Mute/Open Status */}
              <div style={{ width: '50px', color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{stringData.note[0]}</span>
                {showFingering && chordFret === -1 && <span style={{ color: '#ef4444', fontSize: '12px' }}>❌</span>}
                {showFingering && chordFret === 0 && <span style={{ color: '#38bdf8', fontSize: '12px' }}>⭕</span>}
              </div>

              {/* Fret wire container */}
              <div style={{ display: 'flex', flexGrow: 1, backgroundColor: '#23160b', height: '32px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', backgroundColor: 'silver', zIndex: 1 }}></div>

                {Array.from({ length: numFrets + 1 }).map((_, fretNum) => {
                  const freq = getFretFrequency(stringData.frequency, fretNum);
                  const isPitchDetected = isMatch(freq);
                  const isChordMarker = chordFret === fretNum && fretNum > 0;

                  return (
                    <div key={fretNum} style={{ flex: 1, borderRight: '2px solid silver', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      {/* Live Pitch Marker */}
                      {isPitchDetected && (
                        <div style={{ width: '22px', height: '22px', backgroundColor: '#4ade80', borderRadius: '50%', zIndex: 4, boxShadow: '0 0 10px #4ade80' }}></div>
                      )}

                      {/* Chord Note Circle with Finger Number inside */}
                      {isChordMarker && !isPitchDetected && (
                        <div style={{
                          width: '22px',
                          height: '22px',
                          backgroundColor: '#38bdf8',
                          color: '#0f172a',
                          borderRadius: '50%',
                          zIndex: 3,
                          border: '2px solid white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          fontSize: '11px'
                        }}>
                          {finger > 0 ? finger : ''}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Barre Chord Indicator Banner */}
      {showFingering && activeChordVoicing?.barre && (
        <div style={{
          marginTop: '10px',
          padding: '6px 12px',
          backgroundColor: '#1e293b',
          color: '#38bdf8',
          borderRadius: '50px',
          fontSize: '13px',
          textAlign: 'center',
          fontWeight: 'bold',
          border: '1px solid #38bdf8'
        }}>
          🔒 BARRE NOTICE: Place Finger {activeChordVoicing.barre.finger} (Index) flat across Fret {activeChordVoicing.barre.fret}
        </div>
      )}

      {/* Fret numbers */}
      <div style={{ display: 'flex', minWidth: '800px', marginLeft: '50px', color: '#a3a3a3', marginTop: '8px' }}>
        {Array.from({ length: numFrets + 1 }).map((_, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: '12px' }}>{i === 0 ? 'Open' : i}</div>
        ))}
      </div>
    </div>
  );
}