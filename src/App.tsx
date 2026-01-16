import { useState, useCallback } from 'react';
import { Editor } from './components/Editor';
import { ResultPanel } from './components/ResultPanel';
import { compareWithChatGpt } from './utils/chatgpt';
import type { ComparisonResult } from './types';
import './App.css';

function App() {
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = useCallback(async () => {
    if (!inputA.trim() || !inputB.trim()) {
      setError('Both inputs must have content to compare');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const comparisonResult = await compareWithChatGpt(inputA, inputB);
      setResult(comparisonResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [inputA, inputB]);

  const canCompare = inputA.trim().length > 0 && inputB.trim().length > 0 && !isLoading;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Semantic Diff</h1>
        <span className="app-subtitle">Compare text and code semantically</span>
        <button
          className="compare-button"
          onClick={handleCompare}
          disabled={!canCompare}
        >
          {isLoading ? 'Comparing...' : 'Compare'}
        </button>
      </header>

      <main className="app-main">
        <div className="editors-container">
          <Editor label="Input A" value={inputA} onChange={setInputA} />
          <Editor label="Input B" value={inputB} onChange={setInputB} />
        </div>
        <ResultPanel result={result} isLoading={isLoading} error={error} />
      </main>
    </div>
  );
}

export default App;
