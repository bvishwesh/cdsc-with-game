import React from 'react';

const ThinkingLoopi = ({ size = 120, className = "" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle */}
      <circle cx="60" cy="60" r="58" fill="#F4F4F4" stroke="#A7F2B4" strokeWidth="2" opacity="0.1"/>
      
      {/* Main body - rounded rectangle */}
      <rect x="25" y="45" width="70" height="50" rx="35" fill="#A7F2B4"/>
      
      {/* Head - circle */}
      <circle cx="60" cy="35" r="25" fill="#A7F2B4"/>
      
      {/* Eyes - looking thoughtful */}
      <circle cx="52" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="68" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="52" cy="30" r="1.5" fill="#333333"/>
      <circle cx="68" cy="30" r="1.5" fill="#333333"/>
      
      {/* Thinking bubble */}
      <ellipse cx="80" cy="20" rx="12" ry="8" fill="#FFFFFF" stroke="#FFA630" strokeWidth="1"/>
      <circle cx="75" cy="25" r="1" fill="#FFA630"/>
      <circle cx="80" cy="25" r="1" fill="#FFA630"/>
      <circle cx="85" cy="25" r="1" fill="#FFA630"/>
      <path d="M 70 28 Q 75 32 80 28" stroke="#FFA630" strokeWidth="1" fill="none"/>
      
      {/* Neutral mouth */}
      <path d="M 50 38 Q 60 42 70 38" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Arms - thinking pose */}
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#A7F2B4" transform="rotate(-20 35 50)"/>
      <ellipse cx="85" cy="50" rx="8" ry="15" fill="#A7F2B4" transform="rotate(20 85 50)"/>
      
      {/* Hands */}
      <circle cx="28" cy="40" r="4" fill="#A7F2B4"/>
      <circle cx="92" cy="40" r="4" fill="#A7F2B4"/>
      
      {/* Legs */}
      <ellipse cx="45" cy="95" rx="8" ry="12" fill="#A7F2B4"/>
      <ellipse cx="75" cy="95" rx="8" ry="12" fill="#A7F2B4"/>
      
      {/* Feet */}
      <ellipse cx="45" cy="105" rx="6" ry="4" fill="#FFA630"/>
      <ellipse cx="75" cy="105" rx="6" ry="4" fill="#FFA630"/>
      
      {/* Decorative elements */}
      <circle cx="20" cy="25" r="2" fill="#FFA630" opacity="0.3"/>
      <circle cx="100" cy="30" r="2" fill="#FFA630" opacity="0.3"/>
      <circle cx="15" cy="80" r="2" fill="#FFA630" opacity="0.3"/>
    </svg>
  );
};

export default ThinkingLoopi;
