import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { PORTFOLIO_PROFILE, buildLocalFallbackReply } from '../../data/portfolioKnowledge.js';

const INITIAL_GREETING = {
  role: 'assistant',
  content:
    "Hi! I'm Himanshu's AI assistant. 👋 Ask me anything in English, Hindi, or Hinglish about his **6 projects** (including HealthNest & PahadGrow), experience at **Pahadi Bhula Production** and **TransOrg Analytics**, skills, education, or latest resume!",
};

const SUGGESTIONS = [
  'Tell me everything about Himanshu',
  'Tell me about his healthcare project',
  'Show me his best projects',
  'What did he do at TransOrg?',
  'Can I download his latest resume?',
];

function getLinkMeta(rawUrl) {
  if (rawUrl.includes('/resume.pdf')) {
    return { label: 'Download Resume (PDF) ↓', kind: 'resume', download: PORTFOLIO_PROFILE.resumeFilename };
  }
  if (rawUrl.includes('figma.com')) {
    return { label: 'View in Figma ↗', kind: 'action' };
  }
  if (rawUrl.includes('case-study') || rawUrl.includes('case-st')) {
    return { label: 'View Case Study ↗', kind: 'action' };
  }
  if (rawUrl.includes('play.google.com')) {
    return { label: 'Google Play ↗', kind: 'action' };
  }
  if (rawUrl.includes('linkedin.com')) {
    return { label: 'LinkedIn ↗', kind: 'action' };
  }
  if (rawUrl.includes('wa.me')) {
    return { label: 'WhatsApp ↗', kind: 'action' };
  }
  if (rawUrl.startsWith('mailto:')) {
    return { label: `Email ${rawUrl.replace('mailto:', '')} ↗`, kind: 'action' };
  }
  if (rawUrl.includes('pahad-grow.vercel.app') || rawUrl.includes('maadunagirirental.in')) {
    return { label: 'Visit Live Website ↗', kind: 'action' };
  }
  return { label: rawUrl, kind: 'link' };
}

function renderInlineFormatting(text, keyPrefix) {
  const tokenRegex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)|]+|mailto:[^\s)|]+|\/resume\.pdf)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={`${keyPrefix}-b-${i}`} style={{ fontWeight: 700, color: 'inherit' }}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (/^(https?:\/\/|mailto:|\/resume\.pdf)/.test(part)) {
      const cleaned = part.replace(/[.,;]+$/, '');
      const trailing = part.slice(cleaned.length);
      const { label, kind, download } = getLinkMeta(cleaned);

      return (
        <React.Fragment key={`${keyPrefix}-a-${i}`}>
          <a
            href={cleaned}
            target={download ? undefined : '_blank'}
            rel={download ? undefined : 'noopener noreferrer'}
            download={download || undefined}
            style={{
              display: kind === 'resume' || kind === 'action' ? 'inline-flex' : 'inline',
              alignItems: 'center',
              gap: '4px',
              margin: kind === 'resume' || kind === 'action' ? '3px 4px 3px 0' : '0',
              padding: kind === 'resume' ? '5px 11px' : kind === 'action' ? '3px 9px' : '0',
              borderRadius: kind === 'link' ? '0' : '8px',
              backgroundColor:
                kind === 'resume' ? '#18423b' : kind === 'action' ? '#e4eeea' : 'transparent',
              border:
                kind === 'resume'
                  ? '1px solid #18423b'
                  : kind === 'action'
                    ? '1px solid rgba(24, 66, 59, 0.28)'
                    : 'none',
              color: kind === 'resume' ? '#fffdf8' : kind === 'action' ? '#18423b' : '#1d4ed8',
              textDecoration: kind === 'link' ? 'underline' : 'none',
              fontSize: kind === 'link' ? 'inherit' : '12.5px',
              fontWeight: 600,
              lineHeight: 1.35,
              wordBreak: kind === 'link' ? 'break-all' : 'normal',
            }}
          >
            {label}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    return <span key={`${keyPrefix}-t-${i}`}>{part}</span>;
  });
}

function renderFormattedText(text) {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, idx) => (
    <React.Fragment key={idx}>
      {renderInlineFormatting(line, `l-${idx}`)}
      {idx < lines.length - 1 ? <br /> : null}
    </React.Fragment>
  ));
}

export default function AIChatModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFallbackMode, setIsFallbackMode] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [viewportStyle, setViewportStyle] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Open via custom event from desktop & mobile triggers
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setErrorMsg(null);
    };
    window.addEventListener('openAIChat', handleOpen);
    return () => window.removeEventListener('openAIChat', handleOpen);
  }, []);

  // Track mobile virtual keyboard via visualViewport so input never gets covered
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined' || !window.visualViewport) return;
    const vv = window.visualViewport;
    const syncViewport = () => {
      setViewportStyle({
        height: `${vv.height}px`,
        top: `${vv.offsetTop}px`,
      });
    };
    syncViewport();
    vv.addEventListener('resize', syncViewport);
    vv.addEventListener('scroll', syncViewport);
    return () => {
      vv.removeEventListener('resize', syncViewport);
      vv.removeEventListener('scroll', syncViewport);
      setViewportStyle(null);
    };
  }, [isOpen]);

  // Escape closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input on desktop open
  useEffect(() => {
    if (!isOpen) return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (!isCoarse) {
      const timer = setTimeout(() => inputRef.current?.focus(), 140);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Scroll to newest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isLoading, isOpen]);

  const handleSendMessage = useCallback(
    async (textToSend) => {
      const prompt = (textToSend ?? inputValue).trim();
      if (!prompt || isLoading) return;

      setInputValue('');
      setErrorMsg(null);

      const userMessage = { role: 'user', content: prompt };
      const newHistory = [...messages, userMessage];
      setMessages(newHistory);
      setIsLoading(true);

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 16000);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: newHistory }),
          signal: controller.signal,
        });

        const data = await response.json().catch(() => null);

        if (!response.ok || !data?.reply) {
          throw new Error('assistant_unavailable');
        }

        setIsFallbackMode(data.mode === 'fallback');
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } catch {
        // Seamless local knowledge fallback when backend/network is unavailable
        const fallbackReply = buildLocalFallbackReply(newHistory);
        setIsFallbackMode(true);
        setMessages((prev) => [...prev, { role: 'assistant', content: fallbackReply }]);
      } finally {
        clearTimeout(timeout);
        setIsLoading(false);
      }
    },
    [inputValue, isLoading, messages]
  );

  const handleReset = () => {
    setMessages([INITIAL_GREETING]);
    setErrorMsg(null);
    setInputValue('');
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Himanshu's AI Portfolio Assistant"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        top: viewportStyle ? viewportStyle.top : 0,
        height: viewportStyle ? viewportStyle.height : '100dvh',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(20, 24, 22, 0.58)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        padding: '12px',
        animation: 'chatFadeIn 0.2s ease-out forwards',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
      onClick={() => setIsOpen(false)}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <style>{`
        @keyframes chatFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes chatDotBounce {
          0%, 80%, 100% { transform: scale(0.5); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div
        style={{
          position: 'relative',
          width: 'min(540px, 100%)',
          height: 'min(660px, 100%)',
          maxHeight: '100%',
          backgroundColor: '#fffdf8',
          borderRadius: '16px',
          border: '1.5px solid #20231f',
          boxShadow: '6px 6px 0 rgba(24, 26, 24, 0.22), 0 24px 60px rgba(0,0,0,0.32)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'chatSlideUp 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          cursor: 'default',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '1.5px solid #20231f',
            backgroundColor: '#f4efe4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
            <div style={{ position: 'relative', width: '40px', height: '40px', flexShrink: 0 }}>
              <img
                src="/images/profile-himanshu.webp"
                alt="Himanshu Chandola"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #18423b',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  border: '2px solid #f4efe4',
                }}
              />
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 700, fontSize: '14.5px', color: '#181a18' }}>
                  Himanshu&apos;s AI Assistant
                </span>
                <span
                  style={{
                    backgroundColor: isFallbackMode ? '#fef3c7' : '#e4eeea',
                    color: isFallbackMode ? '#92400e' : '#18423b',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    padding: '1px 7px',
                    borderRadius: '99px',
                    border: `1px solid ${isFallbackMode ? '#fcd34d' : 'rgba(24,66,59,0.28)'}`,
                  }}
                >
                  {isFallbackMode ? 'Portfolio Guide' : 'AI Ready'}
                </span>
              </div>
              <div style={{ fontSize: '11.5px', color: '#4b4e47', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                English · Hindi · Hinglish · Resume &amp; 6 Projects
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download={PORTFOLIO_PROFILE.resumeFilename}
              title="Download latest resume (PDF)"
              style={{
                height: '32px',
                padding: '0 9px',
                borderRadius: '8px',
                border: '1px solid rgba(24, 66, 59, 0.3)',
                backgroundColor: '#e4eeea',
                color: '#18423b',
                fontSize: '11.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              CV ↓
            </a>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset conversation"
              title="New conversation"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: '#fffdf8',
                border: '1px solid rgba(32, 35, 31, 0.25)',
                color: '#181a18',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              ↺
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: '#fffdf8',
                border: '1px solid rgba(32, 35, 31, 0.25)',
                color: '#181a18',
                fontSize: '15px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            backgroundColor: '#fffdf8',
          }}
        >
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    maxWidth: '86%',
                    padding: '11px 14px',
                    borderRadius: isUser ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    backgroundColor: isUser ? '#18423b' : '#f4efe4',
                    color: isUser ? '#fffdf8' : '#181a18',
                    border: isUser ? '1px solid #18423b' : '1px solid rgba(32, 35, 31, 0.16)',
                    fontSize: '13.8px',
                    lineHeight: '1.58',
                    wordBreak: 'break-word',
                  }}
                >
                  {isUser ? msg.content : renderFormattedText(msg.content)}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '14px 14px 14px 4px',
                  backgroundColor: '#f4efe4',
                  border: '1px solid rgba(32, 35, 31, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                {[0, 0.18, 0.36].map((delay) => (
                  <span
                    key={delay}
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#18423b',
                      display: 'inline-block',
                      animation: 'chatDotBounce 1.15s infinite ease-in-out',
                      animationDelay: `${delay}s`,
                    }}
                  />
                ))}
                <span style={{ fontSize: '12px', color: '#4b4e47', marginLeft: '5px' }}>
                  Thinking...
                </span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '10px',
                padding: '10px 12px',
                fontSize: '13px',
                color: '#991b1b',
              }}
            >
              {errorMsg}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions (starter chips only) */}
        {messages.length <= 2 && (
          <div
            style={{
              padding: '8px 14px',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              borderTop: '1px dashed rgba(32, 35, 31, 0.16)',
              backgroundColor: '#faf6ed',
              flexShrink: 0,
            }}
          >
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSendMessage(item)}
                style={{
                  whiteSpace: 'nowrap',
                  backgroundColor: '#fffdf8',
                  border: '1px solid rgba(32, 35, 31, 0.25)',
                  borderRadius: '99px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#181a18',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          style={{
            padding: '10px 12px',
            borderTop: '1.5px solid #20231f',
            backgroundColor: '#f4efe4',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexShrink: 0,
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask in English, Hindi, or Hinglish..."
            disabled={isLoading}
            enterKeyHint="send"
            style={{
              flex: 1,
              minWidth: 0,
              padding: '11px 14px',
              borderRadius: '99px',
              border: '1.5px solid rgba(32, 35, 31, 0.35)',
              backgroundColor: '#fffdf8',
              outline: 'none',
              fontSize: '14px',
              color: '#181a18',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#18423b')}
            onBlur={(e) => (e.target.style.borderColor = 'rgba(32, 35, 31, 0.35)')}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            aria-label="Send message"
            style={{
              width: '42px',
              height: '42px',
              flexShrink: 0,
              borderRadius: '50%',
              backgroundColor: !inputValue.trim() || isLoading ? '#9ca3af' : '#18423b',
              color: '#fffdf8',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: !inputValue.trim() || isLoading ? 'not-allowed' : 'pointer',
              fontSize: '17px',
              fontWeight: 700,
            }}
          >
            ➤
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
