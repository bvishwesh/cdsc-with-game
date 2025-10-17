import React from 'react';

const SuccessLoopi = ({ size = 120, className = "" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle with celebration effect */}
      <circle cx="60" cy="60" r="58" fill="#F4F4F4" stroke="#FFA630" strokeWidth="2" opacity="0.1"/>
      
      {/* Main body - rounded rectangle */}
      <rect x="25" y="45" width="70" height="50" rx="35" fill="#FFA630"/>
      
      {/* Head - circle */}
      <circle cx="60" cy="35" r="25" fill="#FFA630"/>
      
      {/* Eyes - excited */}
      <circle cx="52" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="68" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="52" cy="30" r="1.5" fill="#333333"/>
      <circle cx="68" cy="30" r="1.5" fill="#333333"/>
      
      {/* Celebration hat */}
      <rect x="50" y="15" width="20" height="8" rx="4" fill="#A7F2B4"/>
      <circle cx="60" cy="10" r="3" fill="#A7F2B4"/>
      
      {/* Big happy mouth */}
      <path d="M 45 38 Q 60 48 75 38" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round"/>
      
      {/* Arms raised in celebration */}
      <ellipse cx="35" cy="40" rx="8" ry="15" fill="#FFA630" transform="rotate(-30 35 40)"/>
      <ellipse cx="85" cy="40" rx="8" ry="15" fill="#FFA630" transform="rotate(30 85 40)"/>
      
      {/* Hands */}
      <circle cx="28" cy="30" r="4" fill="#FFA630"/>
      <circle cx="92" cy="30" r="4" fill="#FFA630"/>
      
      {/* Legs */}
      <ellipse cx="45" cy="95" rx="8" ry="12" fill="#FFA630"/>
      <ellipse cx="75" cy="95" rx="8" ry="12" fill="#FFA630"/>
      
      {/* Feet */}
      <ellipse cx="45" cy="105" rx="6" ry="4" fill="#A7F2B4"/>
      <ellipse cx="75" cy="105" rx="6" ry="4" fill="#A7F2B4"/>
      
      {/* Celebration confetti */}
      <rect x="15" y="20" width="3" height="8" rx="1.5" fill="#A7F2B4" transform="rotate(45 15 20)"/>
      <rect x="105" y="25" width="3" height="8" rx="1.5" fill="#A7F2B4" transform="rotate(-45 105 25)"/>
      <rect x="20" y="90" width="3" height="8" rx="1.5" fill="#A7F2B4" transform="rotate(30 20 90)"/>
      <rect x="100" y="85" width="3" height="8" rx="1.5" fill="#A7F2B4" transform="rotate(-30 100 85)"/>
      
      {/* Sparkles */}
      <circle cx="25" cy="15" r="2" fill="#A7F2B4" opacity="0.8"/>
      <circle cx="95" cy="20" r="1.5" fill="#A7F2B4" opacity="0.8"/>
      <circle cx="10" cy="70" r="1.5" fill="#A7F2B4" opacity="0.8"/>
      <circle cx="110" cy="75" r="2" fill="#A7F2B4" opacity="0.8"/>
    </svg>
  );
};

export default SuccessLoopi;
