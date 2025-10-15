// src/components/RMGHeader.tsx
import React from 'react';

interface RMGHeaderProps {
  text: string;
}

const RMGHeader: React.FC<RMGHeaderProps> = ({ text }) => {
  return <h1 className="text-3xl font-bold mb-4">{text}</h1>;
};

export default RMGHeader;
// //////////////
// interface RMGHeaderProps {
//   text: string;
//   className?: string;
// }

// const RMGHeader: React.FC<RMGHeaderProps> = ({ text, className }) => {
//   return <h1 className={`text-3xl font-bold mb-4 ${className || ''}`}>{text}</h1>;
// };
