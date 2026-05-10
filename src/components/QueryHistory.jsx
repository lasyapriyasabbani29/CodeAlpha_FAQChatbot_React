import React from 'react';
import './QueryHistory.css';

const QueryHistory = ({ history, onHistoryClick }) => {
  return (
    <div className="history-sidebar">
      <div className="history-header">
        <h2>History</h2>
      </div>
      <div className="history-list">
        {history.length === 0 ? (
          <p className="empty-history">No recent queries</p>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              className="history-item"
              onClick={() => onHistoryClick(item.text)}
            >
              <span className="history-icon">💬</span>
              <div className="history-content">
                <p className="history-text">{item.text}</p>
                <span className="history-time">{item.timestamp}</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default QueryHistory;
