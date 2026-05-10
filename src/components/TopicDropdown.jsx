import React from 'react';
import './TopicDropdown.css';

const TopicDropdown = ({ value, onChange }) => {
  const topics = ['All', 'Shipping', 'Returns', 'Account', 'Payments', 'Orders', 'Support'];

  return (
    <div className="topic-dropdown-container">
      <label htmlFor="topic-select" className="topic-label">Topic:</label>
      <select
        id="topic-select"
        className="topic-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {topics.map(topic => (
          <option key={topic} value={topic}>{topic}</option>
        ))}
      </select>
    </div>
  );
};

export default TopicDropdown;
