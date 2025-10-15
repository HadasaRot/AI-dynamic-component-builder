import React from 'react';

interface RMGButtonProps {
  title: string;
  onClick?: () => void;
}

const RMGButton: React.FC<RMGButtonProps> = ({ title, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
    >
      {title}
    </button>
  );
};

export default RMGButton;
