import { useState, useRef } from 'react';
import { autoCorrelate } from '../utils/pitch';

export default function AudioEngine({ onPitchUpdate }) {
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameRef = useRef(null);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048; 
      source.connect(analyserRef.current);
      
      setIsListening(true);
      processAudio();
    } catch (err) {
      console.error("Microphone failed.", err);
      alert("Please allow microphone access.");
    }
  };

  const processAudio = () => {
    if (!analyserRef.current) return;
    
    const bufferLength = analyserRef.current.fftSize;
    const dataArray = new Float32Array(bufferLength);
    analyserRef.current.getFloatTimeDomainData(dataArray);
    
    const frequency = autoCorrelate(dataArray, audioContextRef.current.sampleRate);
    onPitchUpdate(frequency);

    animationFrameRef.current = requestAnimationFrame(processAudio);
  };

  const stopListening = () => {
    if (audioContextRef.current) audioContextRef.current.close();
    cancelAnimationFrame(animationFrameRef.current);
    setIsListening(false);
    onPitchUpdate(-1);
  };

  return (
    <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e293b', color: 'white', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h2 style={{ margin: '0 0 5px 0' }}>Listen Mode</h2>
        <p style={{ margin: 0, color: isListening ? '#4ade80' : '#94a3b8' }}>
          {isListening ? "🔴 Active: Play a single note on your guitar" : "⚫ Inactive"}
        </p>
      </div>
      <button 
        onClick={isListening ? stopListening : startListening}
        style={{ padding: '10px 20px', backgroundColor: isListening ? '#ef4444' : '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        {isListening ? "Stop Mic" : "Start Mic"}
      </button>
    </div>
  );
}