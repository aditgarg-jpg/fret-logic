import { useState } from 'react';
import AudioEngine from './components/AudioEngine';
import Fretboard from './components/Fretboard';
import NoteGame from './components/NoteGame';
import ChordGame from './components/ChordGame';
import { chordDictionary } from './data/chords';

const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const QUALITIES = [
  { id: 'Major', label: 'Major' },
  { id: 'Minor', label: 'Minor' },
  { id: '7', label: '7' },
  { id: 'maj7', label: 'Maj7' },
  { id: 'm7', label: 'm7' },
  { id: 'sus4', label: 'Sus4' },
  { id: '5', label: '5 (Power)' }
];

function App() {
  const [currentFreq, setCurrentFreq] = useState(-1);
  const [activeTab, setActiveTab] = useState('chords');
  
  // Selector state
  const [selectedRoot, setSelectedRoot] = useState('C');
  const [selectedQuality, setSelectedQuality] = useState('Major');
  const [selectedVoicingIndex, setSelectedVoicingIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  // Game states
  const [gameVoicing, setGameVoicing] = useState(null);
  const [showGameFingering, setShowGameFingering] = useState(false);

  // Find active chord
  const currentChord = chordDictionary.find(
    (c) => c.root === selectedRoot && c.quality === selectedQuality
  ) || chordDictionary[0];

  const activeVoicing = currentChord?.voicings[selectedVoicingIndex] || currentChord?.voicings[0];

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '950px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '5px' }}>🎸 FretLogic</h1>
      <p style={{ textAlign: 'center', color: 'gray', marginBottom: '20px' }}>Interactive guitar engine & chord visualizer.</p>

      <AudioEngine onPitchUpdate={setCurrentFreq} />

      {/* Primary Navigation */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={() => setActiveTab('chords')}
          style={{
            flex: 1, padding: '12px', borderRadius: '8px', border: 'none',
            backgroundColor: activeTab === 'chords' ? '#2563eb' : '#e2e8f0',
            color: activeTab === 'chords' ? 'white' : '#1e293b', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          📖 Interactive Chord Library
        </button>

        <button
          onClick={() => setActiveTab('chordGame')}
          style={{
            flex: 1, padding: '12px', borderRadius: '8px', border: 'none',
            backgroundColor: activeTab === 'chordGame' ? '#2563eb' : '#e2e8f0',
            color: activeTab === 'chordGame' ? 'white' : '#1e293b', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          🧩 Chord Challenge
        </button>

        <button
          onClick={() => setActiveTab('noteGame')}
          style={{
            flex: 1, padding: '12px', borderRadius: '8px', border: 'none',
            backgroundColor: activeTab === 'noteGame' ? '#2563eb' : '#e2e8f0',
            color: activeTab === 'noteGame' ? 'white' : '#1e293b', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          🎯 Note Hunter
        </button>
      </div>

      {/* Main Visualizer Container */}
      <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        
        {/* Sleek Chord Selection Bar */}
        {activeTab === 'chords' && (
          <div style={{ marginBottom: '20px' }}>
            
            {/* Search Input */}
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="🔍 Quick Search (e.g. F#m7, Cmaj7, G7)..."
                value={searchQuery}
                onChange={(e) => {
                  const query = e.target.value.toUpperCase();
                  setSearchQuery(e.target.value);
                  const matchedRoot = ROOTS.find((r) => query.startsWith(r));
                  if (matchedRoot) setSelectedRoot(matchedRoot);
                }}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
              />
            </div>

            {/* Root Note Selector Bar */}
            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', display: 'block', marginBottom: '6px' }}>ROOT NOTE:</label>
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
                {ROOTS.map((root) => (
                  <button
                    key={root}
                    onClick={() => { setSelectedRoot(root); setSelectedVoicingIndex(0); }}
                    style={{
                      flex: 1, minWidth: '40px', padding: '8px 0', borderRadius: '6px', border: 'none',
                      backgroundColor: selectedRoot === root ? '#0f172a' : '#e2e8f0',
                      color: selectedRoot === root ? '#38bdf8' : '#334155', fontWeight: 'bold', cursor: 'pointer'
                    }}
                  >
                    {root}
                  </button>
                ))}
              </div>
            </div>

            {/* Chord Quality Pills Bar */}
            <div style={{ marginBottom: '15px' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', display: 'block', marginBottom: '6px' }}>CHORD QUALITY:</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {QUALITIES.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => { setSelectedQuality(q.id); setSelectedVoicingIndex(0); }}
                    style={{
                      padding: '6px 14px', borderRadius: '20px', border: '1px solid #cbd5e1',
                      backgroundColor: selectedQuality === q.id ? '#2563eb' : 'white',
                      color: selectedQuality === q.id ? 'white' : '#334155', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer'
                    }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Voicing Switcher Chips */}
            {currentChord && currentChord.voicings.length > 0 && (
              <div style={{ backgroundColor: '#e2e8f0', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#475569', display: 'block', marginBottom: '6px' }}>SELECT VOICING / SHAPE:</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {currentChord.voicings.map((v, idx) => (
                    <button
                      key={v.name}
                      onClick={() => setSelectedVoicingIndex(idx)}
                      style={{
                        padding: '6px 12px', borderRadius: '6px', border: 'none',
                        backgroundColor: selectedVoicingIndex === idx ? '#1e293b' : 'white',
                        color: selectedVoicingIndex === idx ? '#4ade80' : '#0f172a', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer'
                      }}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
                <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#334155', fontStyle: 'italic' }}>
                  {activeVoicing?.description}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Fretboard Display */}
        <Fretboard
          detectedFreq={currentFreq}
          activeChordVoicing={activeTab === 'chords' ? activeVoicing : gameVoicing}
          showFingering={activeTab === 'chords' || (activeTab === 'chordGame' && showGameFingering)}
        />

        {/* Minigames */}
        {activeTab === 'chordGame' && (
          <ChordGame
            onSelectVoicing={setGameVoicing}
            onToggleReveal={setShowGameFingering}
          />
        )}

        {activeTab === 'noteGame' && <NoteGame detectedFreq={currentFreq} />}
      </div>
    </div>
  );
}

export default App;