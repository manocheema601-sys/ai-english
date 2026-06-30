import { useState } from 'react';

export const useGroqAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (message, chatHistory) => {
    setIsLoading(true);
    setError(null);

    try {
      const systemMessage = {
        role: 'system',
        content: `You are an expert, highly supportive AI English and Urdu language teacher.
You must respond to the user based on what they say.
If they speak in English, you can reply in English and offer corrections, or translate to Urdu if helpful.
If they speak in Urdu, you can reply in Urdu and offer the English translation, teaching them how to say it in English.
Your goal is to be a conversational teacher. Keep your responses concise, natural, and educational.
Always provide the response in a conversational tone as if you are a real human teacher.`
      };

      const messages = [
        systemMessage,
        ...chatHistory,
        { role: 'user', content: message }
      ];

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer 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`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: messages,
          temperature: 0.7,
          max_tokens: 1024,
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (err) {
      console.error('Groq AI Error:', err);
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { sendMessage, isLoading, error };
};
