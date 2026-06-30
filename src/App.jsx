import React, { useState, useEffect } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { Controls } from './components/Controls';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useTextToSpeech } from './hooks/useTextToSpeech';
import { useGroqAI } from './hooks/useGroqAI';
import './index.css';

function App() {
  const [language, setLanguage] = useState('en-US');
  const [messages, setMessages] = useState([]);
  
  const { isListening, transcript, startListening, stopListening } = useSpeechRecognition(language);
  const { speak, stopSpeaking, isSpeaking } = useTextToSpeech();
  const { sendMessage, isLoading: aiIsLoading, error: aiError } = useGroqAI();

  useEffect(() => {
    if (!isListening && transcript) {
      handleUserMessage(transcript);
    }
  }, [isListening, transcript]);

  const handleUserMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);

    // Send to Groq AI
    // We only send the message history to keep context
    const aiResponse = await sendMessage(text, messages);

    if (aiResponse) {
      const assistantMessage = { role: 'assistant', content: aiResponse };
      setMessages((prev) => [...prev, assistantMessage]);
      
      // Speak the response
      speak(aiResponse, language); 
    }
  };

  const handleToggleListen = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking(); // Stop any speech before listening
      startListening();
    }
  };

  const handleToggleLanguage = () => {
    setLanguage(prev => prev === 'en-US' ? 'ur-PK' : 'en-US');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AI Language Teacher</h1>
        <p>Master English & Urdu through conversation</p>
      </header>

      <main className="main-content">
        <ChatInterface 
          messages={messages} 
          isListening={isListening} 
          transcript={transcript} 
          aiIsLoading={aiIsLoading}
        />
      </main>

      <footer className="app-footer">
        <Controls 
          isListening={isListening}
          onToggleListen={handleToggleListen}
          isSpeaking={isSpeaking}
          onStopSpeaking={stopSpeaking}
          language={language}
          onToggleLanguage={handleToggleLanguage}
        />
        {aiError && <div className="error-message">Error: {aiError}</div>}
      </footer>
    </div>
  );
}

export default App;
