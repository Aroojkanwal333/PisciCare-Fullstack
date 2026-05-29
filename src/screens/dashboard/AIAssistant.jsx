import React, { useState, useRef, useEffect } from 'react';
import './AIAssistant.css';
import { 
  FaRobot, FaPaperPlane, FaUser, FaCode, FaDatabase, 
  FaLightbulb, FaWater, FaFish, FaTemperatureHigh,
  FaExclamationTriangle, FaInfoCircle, FaCog, FaTimes
} from 'react-icons/fa';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "👋 Hello! I'm PisciCare AI Assistant. I specialize in Silver, Rohu, Mahseer, and Sole fish farming. How can I assist you today?", 
      sender: 'ai', 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // ── Session ID (unique per browser tab) ───────────────────────────────────
  const sessionId = useRef(crypto.randomUUID());

  const quickQuestions = [
    "Ideal pH for Silver fish?",
    "Feeding schedule for Rohu?",
    "Mahseer disease symptoms?",
    "Best temperature for Sole?",
    "Water quality standards?",
    "Rohu growth timeline?",
    "Common fish diseases?",
    "Feeding amount calculation?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ── Helper: call backend ───────────────────────────────────────────────────
  const callChatAPI = async (message) => {
    const res = await fetch('http://localhost:3001/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message, 
        sessionId: sessionId.current 
      }),
    });
    const data = await res.json();
    return data.reply || 'Sorry, I could not get a response. Please try again.';
  };

  // ── Handle Send ────────────────────────────────────────────────────────────
  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userText = inputText;

    const userMessage = {
      id: Date.now(),
      text: userText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const reply = await callChatAPI(userText);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: reply,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: '⚠️ Cannot connect to AI server. Please make sure chatbot.js is running on port 3001.',
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // ── Handle Quick Question ──────────────────────────────────────────────────
  const handleQuickQuestion = async (question) => {
    if (isTyping) return;

    const userMessage = {
      id: Date.now(),
      text: question,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const reply = await callChatAPI(question);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: reply,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: '⚠️ Cannot connect to AI server. Please make sure chatbot.js is running on port 3001.',
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // ── Clear Chat ─────────────────────────────────────────────────────────────
  const clearChat = async () => {
    // Tell backend to clear this session history
    await fetch('http://localhost:3001/api/chat/clear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: sessionId.current }),
    }).catch(() => {}); // ignore if backend is down

    setMessages([{
      id: 1,
      text: "👋 Hello! I'm PisciCare AI Assistant. I specialize in Silver, Rohu, Mahseer, and Sole fish farming. How can I assist you today?",
      sender: 'ai',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
  };

  return (
    <div className="ai-assistant">
      <div className="assistant-header dashboard-card">
        <div className="header-content">
          <div className="header-icon-title">
            <FaRobot className="header-icon" />
            <div>
              <h2>AI Assistant</h2>
              <p className="header-subtitle">Smart fish farming guidance for Silver, Rohu, Mahseer, Sole</p>
            </div>
          </div>
          <div className="header-demo">
            <span className="demo-tag">
              <FaFish /> AI LIVE
            </span>
            <button className="clear-btn" onClick={clearChat}>
              <FaTimes /> Clear Chat
            </button>
          </div>
        </div>
        
        <div className="demo-notice">
          <FaInfoCircle className="notice-icon" />
          <p>Powered by GPT-4o-mini. Ask anything about your fish species — diseases, feeding, water quality, and more.</p>
        </div>
      </div>

      <div className="assistant-content">
        <div className="left-column">
          <div className="chat-container dashboard-card">
            <div className="messages-area">
              {messages.map((msg) => (
                <div key={msg.id} className={`message-bubble ${msg.sender}`}>
                  <div className="message-header">
                    <div className="message-sender">
                      {msg.sender === 'ai' ? (
                        <>
                          <FaRobot className="sender-icon ai" />
                          <span className="sender-name">PisciCare AI</span>
                        </>
                      ) : (
                        <>
                          <FaUser className="sender-icon user" />
                          <span className="sender-name">You</span>
                        </>
                      )}
                    </div>
                    <span className="message-time">{msg.time}</span>
                  </div>
                  <div className="message-text">{msg.text}</div>
                </div>
              ))}
              
              {isTyping && (
                <div className="typing-indicator">
                  <div className="typing-content">
                    <FaRobot className="typing-icon" />
                    <div className="typing-text">
                      <span>AI Assistant is analyzing your question</span>
                      <div className="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="quick-questions">
              <h4><FaLightbulb /> Quick Questions:</h4>
              <div className="questions-grid">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="question-chip"
                    onClick={() => handleQuickQuestion(question)}
                    disabled={isTyping}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <form className="chat-input-area" onSubmit={handleSend}>
              <input
                type="text"
                className="chat-input"
                placeholder="Ask about fish diseases, water quality, feeding, growth..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isTyping}
              />
              <button 
                type="submit" 
                className="send-btn" 
                disabled={isTyping || !inputText.trim()}
                title="Send message"
              >
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>

        <div className="right-column">
          {/* Species Guide */}
          <div className="species-guide dashboard-card">
            <div className="guide-header">
              <FaFish className="guide-icon" />
              <h3>Your Fish Species</h3>
            </div>
            <div className="species-list">
              <div className="species-card">
                <div className="species-icon silver">🐟</div>
                <div className="species-info">
                  <h4>Silver Fish</h4>
                  <div className="species-details">
                    <span className="detail"><FaTemperatureHigh /> 25-28°C</span>
                    <span className="detail"><FaWater /> pH 6.8-7.5</span>
                  </div>
                  <p className="species-desc">Surface feeder, fast growth (6-8 months)</p>
                </div>
              </div>
              
              <div className="species-card">
                <div className="species-icon rohu">🐠</div>
                <div className="species-info">
                  <h4>Rohu</h4>
                  <div className="species-details">
                    <span className="detail"><FaTemperatureHigh /> 26-30°C</span>
                    <span className="detail"><FaWater /> pH 6.5-8.0</span>
                  </div>
                  <p className="species-desc">Warm water, 5-7 months growth</p>
                </div>
              </div>
              
              <div className="species-card">
                <div className="species-icon mahseer">🐡</div>
                <div className="species-info">
                  <h4>Mahseer</h4>
                  <div className="species-details">
                    <span className="detail"><FaTemperatureHigh /> 22-26°C</span>
                    <span className="detail"><FaWater /> pH 7.0-8.0</span>
                  </div>
                  <p className="species-desc">Bottom feeder, 8-10 months</p>
                </div>
              </div>
              
              <div className="species-card">
                <div className="species-icon sole">🎣</div>
                <div className="species-info">
                  <h4>Sole</h4>
                  <div className="species-details">
                    <span className="detail"><FaTemperatureHigh /> 20-24°C</span>
                    <span className="detail"><FaWater /> pH 7.2-8.2</span>
                  </div>
                  <p className="species-desc">Premium quality, 12-18 months</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="capabilities-card dashboard-card">
            <div className="capabilities-header">
              <FaCog className="capabilities-icon" />
              <h3>AI Capabilities</h3>
            </div>
            <div className="capabilities-list">
              <div className="capability">
                <FaDatabase className="capability-icon" />
                <div>
                  <h4>Data Analysis</h4>
                  <p>Analyzes water quality trends</p>
                </div>
              </div>
              <div className="capability">
                <FaExclamationTriangle className="capability-icon" />
                <div>
                  <h4>Disease Detection</h4>
                  <p>Identifies common fish diseases</p>
                </div>
              </div>
              <div className="capability">
                <FaWater className="capability-icon" />
                <div>
                  <h4>Water Management</h4>
                  <p>Provides water treatment advice</p>
                </div>
              </div>
              <div className="capability">
                <FaFish className="capability-icon" />
                <div>
                  <h4>Feeding Optimization</h4>
                  <p>Suggests feeding schedules</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;