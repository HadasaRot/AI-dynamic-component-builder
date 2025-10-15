// src/components/RMGText.tsx
import React from 'react';

interface RMGTextProps {
  text: string;
  className?: string;
}

const RMGText: React.FC<RMGTextProps> = ({ text, className }) => {
  return <p className={`text-gray-700 ${className}`}>{text}</p>;
};

export default RMGText;
