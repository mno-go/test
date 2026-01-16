import * as ScrollArea from '@radix-ui/react-scroll-area';
import * as Tabs from '@radix-ui/react-tabs';
import { DifferenceCard } from './DifferenceCard';
import type { ComparisonResult } from '../types';

interface ResultPanelProps {
  result: ComparisonResult | null;
  isLoading: boolean;
  error: string | null;
}

export function ResultPanel({ result, isLoading, error }: ResultPanelProps) {
  if (isLoading) {
    return (
      <div className="result-panel">
        <div className="result-loading">
          <div className="loading-spinner" />
          <span>Analyzing differences with ChatGPT...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="result-panel">
        <div className="result-error">
          <span className="error-icon">⚠</span>
          <span className="error-message">{error}</span>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result-panel">
        <div className="result-placeholder">
          <span>Enter content in both editors and click "Compare" to see semantic differences</span>
        </div>
      </div>
    );
  }

  const { summary, differences, detectedTypeA, detectedTypeB } = result;
  const highImpact = differences.filter(d => d.impact === 'high');
  const mediumImpact = differences.filter(d => d.impact === 'medium');
  const lowImpact = differences.filter(d => d.impact === 'low');

  return (
    <div className="result-panel">
      <Tabs.Root className="result-tabs" defaultValue="all">
        <div className="result-header">
          <div className="result-summary">
            <div className="summary-types">
              <span className="type-badge">A: {detectedTypeA}</span>
              <span className="type-badge">B: {detectedTypeB}</span>
            </div>
            <p className="summary-text">{summary}</p>
          </div>
          <Tabs.List className="tabs-list">
            <Tabs.Trigger className="tab-trigger" value="all">
              All ({differences.length})
            </Tabs.Trigger>
            <Tabs.Trigger className="tab-trigger" value="high">
              High ({highImpact.length})
            </Tabs.Trigger>
            <Tabs.Trigger className="tab-trigger" value="medium">
              Medium ({mediumImpact.length})
            </Tabs.Trigger>
            <Tabs.Trigger className="tab-trigger" value="low">
              Low ({lowImpact.length})
            </Tabs.Trigger>
          </Tabs.List>
        </div>

        <ScrollArea.Root className="scroll-area">
          <ScrollArea.Viewport className="scroll-viewport">
            <Tabs.Content className="tab-content" value="all">
              {differences.length === 0 ? (
                <div className="no-differences">No meaningful differences found</div>
              ) : (
                differences.map((diff, idx) => (
                  <DifferenceCard key={idx} difference={diff} index={idx} />
                ))
              )}
            </Tabs.Content>
            <Tabs.Content className="tab-content" value="high">
              {highImpact.length === 0 ? (
                <div className="no-differences">No high impact differences</div>
              ) : (
                highImpact.map((diff, idx) => (
                  <DifferenceCard key={idx} difference={diff} index={idx} />
                ))
              )}
            </Tabs.Content>
            <Tabs.Content className="tab-content" value="medium">
              {mediumImpact.length === 0 ? (
                <div className="no-differences">No medium impact differences</div>
              ) : (
                mediumImpact.map((diff, idx) => (
                  <DifferenceCard key={idx} difference={diff} index={idx} />
                ))
              )}
            </Tabs.Content>
            <Tabs.Content className="tab-content" value="low">
              {lowImpact.length === 0 ? (
                <div className="no-differences">No low impact differences</div>
              ) : (
                lowImpact.map((diff, idx) => (
                  <DifferenceCard key={idx} difference={diff} index={idx} />
                ))
              )}
            </Tabs.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar className="scrollbar" orientation="vertical">
            <ScrollArea.Thumb className="scrollbar-thumb" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </Tabs.Root>
    </div>
  );
}

