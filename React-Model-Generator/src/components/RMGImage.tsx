// src/components/RMGImage.tsx
import React from 'react';

interface RMGImageProps {
  src: string;
  alt?: string;
  className?: string;
}

const RMGImage: React.FC<RMGImageProps> = ({ src, alt, className }) => {
  return <img src={src} alt={alt} className={`rounded ${className}`} />;
};

export default RMGImage;
