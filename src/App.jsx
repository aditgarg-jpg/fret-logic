import AudioEngine from './components/AudioEngine';
import { standardTuning } from './data/guitar';

function App() {
  return (
    
      🎸 FretLogic Dashboard
      Learn the fretboard, chords, extensions, and theory.
      
      

      
        Standard Tuning Reference:
        
          {standardTuning.map(string => (
            
              String {string.string}: {string.note} ({string.frequency} Hz)
            
          ))}
        
      
    
  );
}

export default App;