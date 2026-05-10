import React, { useState, useEffect } from 'react';
import ChatWindow from './components/ChatWindow';
import QueryHistory from './components/QueryHistory';
import TopicDropdown from './components/TopicDropdown';
import { chatbot } from './nlp/chatbot';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hey there! 👋 I'm your E-commerce assistant. Ask me anything about shipping, returns, payments, or your account!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [queryHistory, setQueryHistory] = useState([]);
  const [topicFilter, setTopicFilter] = useState('All');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleSendMessage = (text) => {
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setQueryHistory(prev => [{ text, timestamp: userMsg.timestamp, id: userMsg.id }, ...prev]);
    setIsTyping(true);

    setTimeout(() => {
      const response = chatbot.query(text, topicFilter);

      let botText;
      switch (response.type) {
        case 'direct_answer':
          botText = response.bestMatch.answer;
          break;
        case 'did_you_mean':
          botText = response.message;
          break;
        case 'multiple_answers':
          botText = response.message;
          break;
        case 'no_match':
        case 'clarification':
          botText = response.message;
          break;
        default:
          botText = response.message || "Something went wrong.";
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        data: response
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handleHistoryClick = (queryText) => {
    handleSendMessage(queryText);
  };

  return (
    <div className="app-container">
      <QueryHistory history={queryHistory} onHistoryClick={handleHistoryClick} />

      <div className="main-content">
        <header className="top-bar">
          <div className="header-left">
            <div className="bot-avatar">
              🤖
              <span className="online-dot"></span>
            </div>
            <div className="header-info">
              <h1>Store Support</h1>
              <p className="header-subtitle">Powered by TF-IDF NLP Engine</p>
            </div>
          </div>
          <div className="header-right">
            <TopicDropdown value={topicFilter} onChange={setTopicFilter} />
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </header>

        <ChatWindow
          messages={messages}
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
        />
      </div>
    </div>
  );
}

export default App;
