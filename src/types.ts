export interface Difference {
  category: 'added' | 'removed' | 'changed' | 'contradiction' | 'structural';
  location: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
}

export interface ComparisonResult {
  detectedTypeA: string;
  detectedTypeB: string;
  summary: string;
  differences: Difference[];
}

export type SupportedLanguage = 
  | 'json'
  | 'xml'
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'csharp'
  | 'yaml'
  | 'sql'
  | 'html'
  | 'css'
  | 'markdown'
  | 'plaintext';

