
import React from 'react';

interface InputAreaProps {
  claimText: string;
  setClaimText: (text: string) => void;
  handleAnalysis: () => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ claimText, setClaimText, handleAnalysis, isLoading }) => {
  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <textarea
        value={claimText}
        onChange={(e) => setClaimText(e.target.value)}
        placeholder="Enter a claim, argument, or text to analyze..."
        className="w-full h-48 p-4 bg-brand-surface border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200 resize-y text-brand-text placeholder-gray-500"
        disabled={isLoading}
      />
      <button
        onClick={handleAnalysis}
        disabled={isLoading || !claimText.trim()}
        className="mt-4 w-full py-3 px-6 bg-brand-primary text-brand-bg font-bold rounded-lg hover:bg-sky-400 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
      >
        {isLoading ? 'Analyzing...' : 'Deconstruct Reasoning'}
      </button>
    </div>
  );
};

export default InputArea;
