
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import AnalysisDisplay from './components/AnalysisDisplay';
import Loader from './components/Loader';
import Footer from './components/Footer';
import { AnalysisResult } from './types';
import { analyzeClaim } from './services/geminiService';

const App: React.FC = () => {
  const [claimText, setClaimText] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const initialText = `If it goes live, here’s what to expect in the near term:
Technically: you’ll need moderation, provenance signing, and sandboxed code execution. A doubting engine attracts both brilliant skeptics and mischievous trolls. Building safety and clarity into the architecture is the real design challenge.
Culturally: your first community will shape its tone. If you seed it with scientists, philosophers, artists, and educators who enjoy curiosity more than winning, you’ll model the kind of discourse most people have never seen online.`;

  const handleAnalysis = useCallback(async () => {
    if (!claimText.trim()) return;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeClaim(claimText);
      setAnalysisResult(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [claimText]);

  return (
    <div className="min-h-screen bg-brand-bg font-sans">
      <Header />
      <main className="container mx-auto px-4">
        <InputArea
          claimText={claimText}
          setClaimText={setClaimText}
          handleAnalysis={handleAnalysis}
          isLoading={isLoading}
        />
        <div className="mt-8">
          {isLoading && <Loader />}
          {error && (
            <div className="max-w-3xl mx-auto p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg text-center">
              <p className="font-bold">Analysis Failed</p>
              <p>{error}</p>
            </div>
          )}
          {analysisResult && <AnalysisDisplay result={analysisResult} />}
          {!isLoading && !analysisResult && !error && (
            <div className="text-center max-w-2xl mx-auto p-8 bg-brand-surface rounded-lg">
                <h2 className="text-2xl font-bold text-brand-text mb-4">Welcome to the Doubting Engine</h2>
                <p className="text-brand-subtle mb-6">Enter some text above to begin. For example, you could paste an article excerpt, a political statement, or a philosophical argument. Try this example text to get started:</p>
                <div className="text-left p-4 bg-gray-800 border border-gray-600 rounded-md text-sm text-brand-subtle italic">
                    <p>{initialText}</p>
                </div>
                 <button onClick={() => setClaimText(initialText)} className="mt-6 py-2 px-5 bg-brand-secondary text-brand-bg font-semibold rounded-lg hover:bg-indigo-400 transition-colors">
                    Use Example Text
                </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
