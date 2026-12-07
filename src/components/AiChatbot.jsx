import React, { useState, useRef, useEffect } from 'react';
import { useSiteContent } from '../context/SiteContentContext.jsx';

const QUICK_PROMPTS = [
  'Chandeliers for Living Room',
  'Wholesale & Bulk Quote',
  'Showroom Location',
  'Modular Switches & Fans'
];

function getBotReply(input) {
  const q = input.toLowerCase();
  if (q.includes('chandelier') || q.includes('living') || q.includes('crystal')) {
    return 'We have Royal Crystal, Grand Statement, and Artisan Blue Glass chandeliers—plus custom drop lengths for double-height living rooms. Would you like photos & pricing on WhatsApp?';
  }
  if (q.includes('wholesale') || q.includes('bulk') || q.includes('boq') || q.includes('price')) {
    return 'Rex Lights supplies direct Troop Bazar wholesale pricing for contractors, architects, and bulk buyers. Share your BOQ or quantity on WhatsApp (+91 90522 20536) for an instant quote.';
  }
  if (q.includes('location') || q.includes('address') || q.includes('showroom') || q.includes('where')) {
    return 'Our flagship showroom is at Troop Bazar, Koti, Hyderabad, Telangana 500001 (Est. 1985). You can also tap Google Maps Directions to navigate straight to us!';
  }
  if (q.includes('fan') || q.includes('switch') || q.includes('modular') || q.includes('havells') || q.includes('legrand')) {
    return 'We stock Designer BLDC Ceiling Fans and Modular/Smart Switches from Legrand, GM Modular, Goldmedal, Anchor, Havells, Crompton, Wipro, and Orient.';
  }
  return 'Thanks for reaching out to Rex Lights! I can help you with Luxury Chandeliers, Decorative Lights, Architectural LEDs, Fans, Switches, or Wholesale Quotes. Tap below to chat directly on WhatsApp.';
}

export default function AiChatbot() {
  const { content, openWhatsApp } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Welcome to Rex Lights! I am your AI Lighting Concierge. Ask me about chandeliers, LEDs, fans, switches, or wholesale quotes.'
    }
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getBotReply(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'bot', text: reply }
    ]);
    setInput('');
  };

  return (
    <div className="ai-chatbot-root">
      {open && (
        <div className="ai-chat-window" role="dialog" aria-label="Rex Lights AI Concierge">
          <div className="ai-chat-header">
            <div className="ai-chat-title">
              <span className="ai-status-dot" />
              <div>
                <strong>Rex Lights AI Concierge</strong>
                <span>Troop Bazar · Instant Guidance</span>
              </div>
            </div>
            <button
              type="button"
              className="ai-close-btn"
              aria-label="Close AI Chat"
              onClick={() => setOpen(false)}
            >
              &times;
            </button>
          </div>

          <div className="ai-chat-messages" ref={listRef} data-lenis-prevent>
            {messages.map((m, idx) => (
              <div key={idx} className={`ai-msg ai-msg-${m.role}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="ai-quick-chips">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="ai-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="ai-chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about lights, fans, switches..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="ai-send-btn">
              Send
            </button>
          </form>

          <button
            type="button"
            className="ai-wa-handoff"
            onClick={() =>
              openWhatsApp(
                `Hello ${content.brand.name}! I was chatting with your AI Concierge and would like a quote.`
              )
            }
          >
            Continue on WhatsApp →
          </button>
        </div>
      )}

      <button
        type="button"
        className="ai-fab-btn"
        aria-label="Open Rex Lights AI Concierge"
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-3l-2 3-2-3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h3V4a2 2 0 0 1 2-2z" />
          <circle cx="9.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}
