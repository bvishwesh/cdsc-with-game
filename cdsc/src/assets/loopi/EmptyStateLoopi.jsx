import React from 'react';

const EmptyStateLoopi = ({ size = 120, className = "" }) => {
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
      
      {/* Eyes - looking curious */}
      <circle cx="52" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="68" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="52" cy="30" r="1.5" fill="#333333"/>
      <circle cx="68" cy="30" r="1.5" fill="#333333"/>
      
      {/* Question mark above head */}
      <circle cx="60" cy="15" r="8" fill="#FFA630"/>
      <text x="60" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">?</text>
      
      {/* Neutral mouth */}
      <path d="M 50 38 Q 60 42 70 38" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Arms - thinking pose */}
      <ellipse cx="35" cy="50" rx="8" ry="15" fill="#A7F2B4" transform="rotate(-15 35 50)"/>
      <ellipse cx="85" cy="50" rx="8" ry="15" fill="#A7F2B4" transform="rotate(15 85 50)"/>
      
      {/* Hands */}
      <circle cx="30" cy="40" r="4" fill="#A7F2B4"/>
      <circle cx="90" cy="40" r="4" fill="#A7F2B4"/>
      
      {/* Legs */}
      <ellipse cx="45" cy="95" rx="8" ry="12" fill="#A7F2B4"/>
      <ellipse cx="75" cy="95" rx="8" ry="12" fill="#A7F2B4"/>
      
      {/* Feet */}
      <ellipse cx="45" cy="105" rx="6" ry="4" fill="#FFA630"/>
      <ellipse cx="75" cy="105" rx="6" ry="4" fill="#FFA630"/>
      
      {/* Decorative elements */}
      <circle cx="20" cy="25" r="2" fill="#FFA630" opacity="0.4"/>
      <circle cx="100" cy="30" r="3" fill="#FFA630" opacity="0.4"/>
      <circle cx="15" cy="80" r="2" fill="#FFA630" opacity="0.4"/>
    </svg>
  );
};

export default EmptyStateLoopi;
