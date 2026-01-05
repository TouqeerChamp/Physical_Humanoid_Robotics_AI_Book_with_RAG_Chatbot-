import React, { useState } from 'react';
import './ChatWidget.css';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I am your AI assistant for Physical AI & Humanoid Robotics. Ask me anything about the textbook.', sender: 'bot' }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = async () => {
    if (userInput.trim() === '') return;

    const newMessage = { id: Date.now(), text: userInput, sender: 'user' };
    const userQuery = userInput;

    setMessages(prev => [...prev, newMessage]);
    setUserInput('');
    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userQuery, top_k: 3 }),
      });

      const data = await response.json();

      // Create a bot response that includes both answer and sources
      const botResponse = {
        id: Date.now() + 1,
        answer: data.answer || "Server responded, but no text was found.",
        sources: data.sources || [],
        sender: 'bot'
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('API Error:', error);
      const botResponse = {
        id: Date.now() + 1,
        answer: "Error: Could not connect to the RAG API server (Is the server running on port 8000?). Please check your terminal.",
        sources: [],
        sender: 'bot'
      };
      setMessages(prev => [...prev, botResponse]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-widget">
      {isOpen ? (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Physical AI & Humanoid Robotics Assistant</h3>
            <button className="close-button" onClick={toggleChat}>×</button>
          </div>
          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.sender}`}>
                {message.sender === 'user' ? (
                  <div>{message.text}</div>
                ) : (
                  <div>
                    <div className="answer">{message.answer}</div>
                    {message.sources && message.sources.length > 0 && (
                      <div className="sources-section">
                        <strong>Sources:</strong>
                        {message.sources.map((source, index) => (
                          <div key={index} className="source-item">
                            <span className="source-text">{source.text.substring(0, 100)}...</span>
                            <span className="source-meta">Source: {source.source}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="message bot"><div className="thinking">Thinking...</div></div>}
          </div>
          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Ask a question about Physical AI & Humanoid Robotics..."
              className="chat-input"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              className="send-button"
              onClick={handleSendMessage}
              disabled={loading}
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button className="chat-toggle-button" onClick={toggleChat}>
          💬
        </button>
      )}
    </div>
  );
};

export default ChatWidget;