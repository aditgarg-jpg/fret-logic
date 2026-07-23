import { useState, useRef } from 'react';

export default function AudioEngine() {
  const [isListening, setIsListening] = useState(false);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameRef = useRef(null);

  const startListening = async () => {
    try {
      // 1. Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // 2. Create the Audio Context
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      
      // 3. Create the Analyzer (slices audio into time windows)
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048; 
      
      source.connect(analyserRef.current);
      setIsListening(true);
      
      // 4. Start processing the audio frame by frame
      processAudio();
    } catch (err) {
      console.error("Microphone access denied or failed.", err);
      alert("Please allow microphone access to use this feature.");
    }
  };

  const processAudio = () => {
    if (!analyserRef.current) return;
    
    const bufferLength = analyserRef.current.fftSize;
    const dataArray = new Float32Array(bufferLength);
    
    // Populate array with current audio wave data
    analyserRef.current.getFloatTimeDomainData(dataArray);
    
    // TODO: Pass dataArray into a pitch detection algorithm (like ML5.js or Pitchy)
    // console.log("Capturing audio data...", dataArray[0]);

    // Loop at 60fps
    animationFrameRef.current = requestAnimationFrame(processAudio);
  };

  const stopListening = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    cancelAnimationFrame(animationFrameRef.current);
    setIsListening(false);
  };

  return (
    
      The Listening Coach
      Status: {isListening ? "🔴 Listening to your guitar..." : "⚫ Inactive"}
      
        {isListening ? "Stop Microphone" : "Enable Microphone"}
      
    
  );
}