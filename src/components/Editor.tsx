import { useCallback, useMemo } from 'react';
import MonacoEditor from '@monaco-editor/react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { detectLanguage } from '../utils/detectLanguage';
import { formatJson, formatXml, canFormatJson, canFormatXml } from '../utils/formatters';
import type { SupportedLanguage } from '../types';

interface EditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function Editor({ label, value, onChange }: EditorProps) {
  const detectedLanguage = useMemo<SupportedLanguage>(() => {
    return detectLanguage(value);
  }, [value]);

  const canFormat = useMemo(() => {
    return canFormatJson(value) || canFormatXml(value);
  }, [value]);

  const formatType = useMemo(() => {
    if (canFormatJson(value)) return 'JSON';
    if (canFormatXml(value)) return 'XML';
    return null;
  }, [value]);

  const handleFormat = useCallback(() => {
    if (canFormatJson(value)) {
      const formatted = formatJson(value);
      if (formatted) onChange(formatted);
    } else if (canFormatXml(value)) {
      const formatted = formatXml(value);
      if (formatted) onChange(formatted);
    }
  }, [value, onChange]);

  const handleClear = useCallback(() => {
    onChange('');
  }, [onChange]);

  const handleEditorChange = useCallback((newValue: string | undefined) => {
    onChange(newValue ?? '');
  }, [onChange]);

  return (
    <div className="editor-container">
      <div className="editor-header">
        <span className="editor-label">{label}</span>
        <span className="editor-language">{detectedLanguage}</span>
        <div className="editor-actions">
          <Tooltip.Provider>
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  className="editor-button"
                  onClick={handleFormat}
                  disabled={!canFormat}
                >
                  Format{formatType ? ` ${formatType}` : ''}
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content className="tooltip-content" sideOffset={5}>
                  {canFormat 
                    ? `Format as ${formatType}` 
                    : 'Only JSON and XML can be formatted'}
                  <Tooltip.Arrow className="tooltip-arrow" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          </Tooltip.Provider>
          <button className="editor-button" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>
      <div className="editor-wrapper">
        <MonacoEditor
          height="100%"
          language={detectedLanguage}
          value={value}
          onChange={handleEditorChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            padding: { top: 8, bottom: 8 },
          }}
        />
      </div>
    </div>
  );
}

