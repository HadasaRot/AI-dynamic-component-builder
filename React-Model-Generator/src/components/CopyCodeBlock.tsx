import React, { useState } from 'react';

interface CopyCodeBlockProps {
  code: string;
}

const CopyCodeBlock: React.FC<CopyCodeBlockProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => alert('שגיאה בהעתקת הקוד'));
  };

  return (
    <div className="relative bg-gray-100 p-4 rounded overflow-auto">
      <pre className="whitespace-pre-wrap">{code}</pre>

      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 bg-white border border-gray-300 rounded p-1 hover:bg-gray-200 shadow"
        title="העתק קוד"
      >
        {copied ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16h8M8 12h8m-6 8h6a2 2 0 002-2V8m-2 12H6a2 2 0 01-2-2V4a2 2 0 012-2h8l6 6v12a2 2 0 01-2 2z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default CopyCodeBlock;
