import React, { useState } from 'react';
import './MessageBubble.css';

const intentColors = {
  Shipping: { bg: 'rgba(59, 130, 246, 0.2)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
  Returns: { bg: 'rgba(244, 114, 182, 0.2)', text: '#f472b6', border: 'rgba(244, 114, 182, 0.3)' },
  Account: { bg: 'rgba(52, 211, 153, 0.2)', text: '#34d399', border: 'rgba(52, 211, 153, 0.3)' },
  Payments: { bg: 'rgba(251, 191, 36, 0.2)', text: '#fbbf24', border: 'rgba(251, 191, 36, 0.3)' },
  Orders: { bg: 'rgba(167, 139, 250, 0.2)', text: '#a78bfa', border: 'rgba(167, 139, 250, 0.3)' },
  Support: { bg: 'rgba(248, 113, 113, 0.2)', text: '#f87171', border: 'rgba(248, 113, 113, 0.3)' },
};

const IntentBadge = ({ intent }) => {
  const colors = intentColors[intent] || { bg: 'rgba(124, 92, 252, 0.2)', text: '#a78bfa', border: 'rgba(124, 92, 252, 0.3)' };
  return (
    <span
      className="intent-badge"
      style={{ background: colors.bg, color: colors.text, borderColor: colors.border }}
    >
      {intent}
    </span>
  );
};

const ConfidenceBar = ({ score }) => {
  const percentage = (score * 100).toFixed(0);
  return (
    <div className="confidence-bar-container">
      <div className="confidence-bar-label">
        <span>Confidence</span>
        <span className="confidence-value">{percentage}%</span>
      </div>
      <div className="confidence-bar-track">
        <div
          className="confidence-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const MessageBubble = ({ message, onSuggestionClick }) => {
  const { sender, text, timestamp, data } = message;
  const isBot = sender === 'bot';
  const [feedback, setFeedback] = useState(null);
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className={`message-wrapper ${isBot ? 'bot-wrapper' : 'user-wrapper'}`}>
      {isBot && <div className="bot-avatar-small">🤖</div>}
      <div className={`message-bubble ${isBot ? 'bot-bubble' : 'user-bubble'}`}>
        <p className="message-text">{text}</p>

        {/* === DIRECT ANSWER === */}
        {isBot && data && data.type === 'direct_answer' && (
          <div className="message-meta">
            <div className="meta-row">
              <IntentBadge intent={data.bestMatch.intent} />
            </div>
            <ConfidenceBar score={data.bestMatch.score} />

            {data.alternatives && data.alternatives.length > 0 && (
              <div className="accordion">
                <button
                  className={`accordion-toggle ${accordionOpen ? 'open' : ''}`}
                  onClick={() => setAccordionOpen(!accordionOpen)}
                >
                  <span>📋 Top {data.alternatives.length + 1} matches</span>
                  <span className={`accordion-arrow ${accordionOpen ? 'open' : ''}`}>▾</span>
                </button>
                {accordionOpen && (
                  <div className="accordion-content">
                    {data.alternatives.map((alt, idx) => (
                      <div key={idx} className="accordion-item">
                        <div className="accordion-item-header">
                          <IntentBadge intent={alt.intent} />
                          <span className="accordion-item-score">{(alt.score * 100).toFixed(0)}%</span>
                        </div>
                        <p className="accordion-item-question">{alt.question}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {data.bestMatch.followUps && data.bestMatch.followUps.length > 0 && (
              <div className="follow-up-box">
                <p className="follow-up-title">🔁 Related questions</p>
                <div className="follow-up-chips">
                  {data.bestMatch.followUps.map((fq, idx) => (
                    <button key={idx} className="follow-up-chip" onClick={() => onSuggestionClick(fq)}>
                      {fq}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === DID YOU MEAN === */}
        {isBot && data && data.type === 'did_you_mean' && (
          <div className="message-meta">
            <div className="suggestion-box did-you-mean">
              <p className="suggestion-title">💡 Did you mean…?</p>
              <div className="suggestion-chips">
                {data.suggestions.map((s, idx) => (
                  <button key={idx} className="suggestion-chip" onClick={() => onSuggestionClick(s.question)}>
                    <span className="chip-text">{s.question}</span>
                    <IntentBadge intent={s.intent} />
                  </button>
                ))}
              </div>
            </div>
            {data.clarification && (
              <p className="clarification-prompt">{data.clarification}</p>
            )}
          </div>
        )}

        {/* === MULTIPLE ANSWERS === */}
        {isBot && data && data.type === 'multiple_answers' && (
          <div className="message-meta">
            <div className="multiple-answers-box">
              {data.multipleMatches.map((match, idx) => (
                <div key={idx} className="multi-answer-card">
                  <div className="multi-answer-header">
                    <IntentBadge intent={match.intent} />
                    <span className="multi-answer-score">{(match.score * 100).toFixed(0)}%</span>
                  </div>
                  <p className="multi-answer-question">{match.question}</p>
                  <p className="multi-answer-text">{match.answer}</p>
                  {match.followUps && match.followUps.length > 0 && (
                    <div className="follow-up-chips compact">
                      {match.followUps.slice(0, 1).map((fq, i) => (
                        <button key={i} className="follow-up-chip small" onClick={() => onSuggestionClick(fq)}>
                          🔁 {fq}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {data.clarification && (
              <p className="clarification-prompt">{data.clarification}</p>
            )}
          </div>
        )}

        {/* === NO MATCH / CLARIFICATION === */}
        {isBot && data && (data.type === 'no_match' || data.type === 'clarification') && (
          <div className="message-meta">
            {data.clarification && (
              <p className="clarification-prompt">{data.clarification}</p>
            )}
            {data.suggestions && data.suggestions.length > 0 && (
              <div className="suggestion-box">
                <p className="suggestion-title">💡 Try one of these instead:</p>
                <div className="suggestion-chips">
                  {data.suggestions.map((s, idx) => (
                    <button key={idx} className="suggestion-chip" onClick={() => onSuggestionClick(s.question)}>
                      <span className="chip-text">{s.question}</span>
                      <IntentBadge intent={s.intent} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="message-footer">
          <span className="timestamp">{timestamp}</span>
          {isBot && (
            <div className="feedback-actions">
              <button
                className={`feedback-btn ${feedback === 'up' ? 'active up' : ''}`}
                onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
                title="Helpful"
              >
                👍
              </button>
              <button
                className={`feedback-btn ${feedback === 'down' ? 'active down' : ''}`}
                onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
                title="Not helpful"
              >
                👎
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
