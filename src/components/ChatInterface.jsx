import React, { useEffect, useRef } from 'react';

export const ChatInterface = ({ messages, isListening, transcript, aiIsLoading }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, transcript, aiIsLoading]);

  return (
    <div className="chat-interface">
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="welcome-message">
            <h2>Welcome to your AI Language Teacher!</h2>
            <p>Tap the microphone to start speaking in English or Urdu.</p>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`message-wrapper ${msg.role}`}>
            <div className={`message-bubble ${msg.role}`}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {isListening && transcript && (
          <div className="message-wrapper user">
            <div className="message-bubble user is-transcript">
              <span className="typing-indicator">{transcript}</span>
            </div>
          </div>
        )}

        {aiIsLoading && (
          <div className="message-wrapper assistant">
            <div className="message-bubble assistant loading">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
