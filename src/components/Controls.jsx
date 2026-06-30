import React from 'react';
import { Mic, MicOff, Volume2, VolumeX, Languages } from 'lucide-react';

export const Controls = ({
  isListening,
  onToggleListen,
  isSpeaking,
  onStopSpeaking,
  language,
  onToggleLanguage
}) => {
  return (
    <div className="controls-container glass-panel">
      <button 
        className={`control-btn lang-btn`}
        onClick={onToggleLanguage}
        title="Toggle Language (English / Urdu)"
      >
        <Languages size={24} />
        <span className="lang-text">{language === 'en-US' ? 'EN' : 'UR'}</span>
      </button>

      <button 
        className={`control-btn mic-btn ${isListening ? 'listening pulsing' : ''}`}
        onClick={onToggleListen}
        title={isListening ? "Stop Listening" : "Start Listening"}
      >
        {isListening ? <Mic size={32} /> : <MicOff size={32} />}
      </button>

      <button 
        className={`control-btn speaker-btn ${isSpeaking ? 'speaking pulsing-subtle' : ''}`}
        onClick={isSpeaking ? onStopSpeaking : undefined}
        title="Stop Speaking"
        disabled={!isSpeaking}
      >
        {isSpeaking ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
    </div>
  );
};
