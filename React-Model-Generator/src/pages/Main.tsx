import React, { useState } from 'react';
import ComponentFactory from '../components/ComponentFactory';
import axios from 'axios';
import { ClipboardCopy, Check } from 'lucide-react';
import './Main.css';

interface ComponentConfig {
  type: 'RMGButton' | 'RMGHeader' | 'RMGInput' | 'RMGText' | 'RMGImage';
  props: any;
}

interface ServerResponse {
  json: ComponentConfig[];
  jsx: string;
}

const GeneratorPage = () => {
  const [description, setDescription] = useState('');
  const [components, setComponents] = useState<ComponentConfig[]>([]);
  const [jsxCode, setJsxCode] = useState<string>(''); 
  const [showCode, setShowCode] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setError('');
    setComponents([]);
    setJsxCode('');
    setShowCode(false);
    setCopied(false);
    setLoading(true);

    try {
      const res = await axios.post<ServerResponse>('http://localhost:3000/text', {
        text: description,
      });

      if (!Array.isArray(res.data.json)) {
        setError('Invalid response from server.');
        return;
      }

      setComponents(res.data.json);
      setJsxCode(res.data.jsx);

    } catch (err) {
      console.error('Error:', err);
      setError('An error occurred while generating the mockup.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(jsxCode)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => alert('Failed to copy code.'));
  };

  return (
    <div className="generator-container">
      <div className="generator-box">

        <h1 className="generator-title">AI Mockup Generator</h1>

        <textarea
          className="generator-textarea"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter Text"
        />

        <button
          className="generator-button"
          onClick={handleGenerate}
          disabled={loading}
        >
          Generate Mockup
        </button>

        {loading && (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        )}

        {error && (
          <div className="generator-error">
            {error}
          </div>
        )}

        {components.length > 0 && !loading && (
          <>
            <button
              className="generator-button toggle-button"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? 'Show Rendered UI' : 'Show React Code'}
            </button>

            {!showCode && (
              <div className="components-container">
                {components.map((comp, i) => (
                  <ComponentFactory key={i} component={comp} />
                ))}
              </div>
            )}

            {showCode && (
              <div className="code-container">
                <pre className="code-content">{jsxCode}</pre>
                <button
                  className="copy-button"
                  onClick={handleCopyCode}
                  title="Copy Code"
                >
                  {copied ? <Check className="icon copied" /> : <ClipboardCopy className="icon" />}
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default GeneratorPage;
