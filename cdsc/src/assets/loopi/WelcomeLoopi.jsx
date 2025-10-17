import React from 'react';

const WelcomeLoopi = ({ size = 120, className = "" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle with subtle glow */}
      <circle cx="60" cy="60" r="58" fill="#F4F4F4" stroke="#FFA630" strokeWidth="2" opacity="0.1"/>
      
      {/* Main body - rounded rectangle */}
      <rect x="25" y="45" width="70" height="50" rx="35" fill="#FFA630"/>
      
      {/* Head - circle */}
      <circle cx="60" cy="35" r="25" fill="#FFA630"/>
      
      {/* Eyes */}
      <circle cx="52" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="68" cy="30" r="3" fill="#FFFFFF"/>
      <circle cx="52" cy="30" r="1.5" fill="#333333"/>
      <circle cx="68" cy="30" r="1.5" fill="#333333"/>
      
      {/* Happy mouth */}
      <path d="M 50 38 Q 60 45 70 38" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Waving arm */}
      <ellipse cx="85" cy="50" rx="8" ry="15" fill="#FFA630" transform="rotate(15 85 50)"/>
      <circle cx="90" cy="40" r="6" fill="#FFA630"/>
      
      {/* Hand */}
      <circle cx="95" cy="35" r="4" fill="#FFA630"/>
      
      {/* Legs */}
      <ellipse cx="45" cy="95" rx="8" ry="12" fill="#FFA630"/>
      <ellipse cx="75" cy="95" rx="8" ry="12" fill="#FFA630"/>
      
      {/* Feet */}
      <ellipse cx="45" cy="105" rx="6" ry="4" fill="#A7F2B4"/>
      <ellipse cx="75" cy="105" rx="6" ry="4" fill="#A7F2B4"/>
      
      {/* Decorative elements */}
      <circle cx="20" cy="25" r="3" fill="#A7F2B4" opacity="0.6"/>
      <circle cx="100" cy="30" r="2" fill="#A7F2B4" opacity="0.6"/>
      <circle cx="15" cy="80" r="2" fill="#A7F2B4" opacity="0.6"/>
    </svg>
  );
};

export default WelcomeLoopi;
