import type { SupportedLanguage } from '../types';

/**
 * Detect content type using deterministic rules.
 * Order of precedence:
 * 1. JSON.parse succeeds → json
 * 2. DOMParser parses valid XML → xml
 * 3. Pattern-based detection for common languages
 * 4. Default → plaintext
 */
export function detectLanguage(content: string): SupportedLanguage {
  const trimmed = content.trim();
  
  if (!trimmed) {
    return 'plaintext';
  }

  // 1. Try JSON
  if (isValidJson(trimmed)) {
    return 'json';
  }

  // 2. Try XML
  if (isValidXml(trimmed)) {
    return 'xml';
  }

  // 3. Pattern-based detection
  return detectByPatterns(trimmed);
}

function isValidJson(content: string): boolean {
  // Quick check for JSON-like structure
  if (!(content.startsWith('{') || content.startsWith('['))) {
    return false;
  }
  
  try {
    JSON.parse(content);
    return true;
  } catch {
    return false;
  }
}

function isValidXml(content: string): boolean {
  // Quick check for XML-like structure
  if (!content.startsWith('<')) {
    return false;
  }
  
  // Skip HTML detection for now - check for XML declaration or root element
  if (content.toLowerCase().startsWith('<!doctype html') || 
      content.toLowerCase().startsWith('<html')) {
    return false; // This is HTML, not XML
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'application/xml');
    const parseError = doc.querySelector('parsererror');
    return !parseError;
  } catch {
    return false;
  }
}

function detectByPatterns(content: string): SupportedLanguage {
  // HTML detection
  if (/^<!DOCTYPE html/i.test(content) || /^<html/i.test(content)) {
    return 'html';
  }

  // TypeScript patterns (before JavaScript since it's a superset)
  if (/\b(interface|type|enum|namespace)\s+\w+/.test(content) ||
      /:\s*(string|number|boolean|any|void|never)\b/.test(content) ||
      /<\w+>/.test(content) && /\bfunction\b/.test(content)) {
    return 'typescript';
  }

  // JavaScript patterns
  if (/\b(function|const|let|var|class|import|export|require)\b/.test(content) ||
      /=>\s*{/.test(content) ||
      /\bconsole\.(log|error|warn)\b/.test(content)) {
    return 'javascript';
  }

  // Python patterns
  if (/^(import|from|def|class|if __name__)\b/m.test(content) ||
      /^\s*def\s+\w+\s*\(/.test(content) ||
      /print\s*\(/.test(content)) {
    return 'python';
  }

  // C# patterns
  if (/\b(namespace|using|public|private|protected|internal|class|struct|interface)\s+/.test(content) ||
      /\[[\w]+\]/.test(content) && /\bclass\b/.test(content)) {
    return 'csharp';
  }

  // YAML patterns
  if (/^[\w-]+:\s*.+$/m.test(content) && !content.includes('{') ||
      /^---\s*$/m.test(content)) {
    return 'yaml';
  }

  // SQL patterns
  if (/\b(SELECT|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|FROM|WHERE|JOIN)\b/i.test(content)) {
    return 'sql';
  }

  // CSS patterns
  if (/^[\w\-\.\#\[\]]+\s*{[^}]*}/m.test(content) ||
      /@(media|import|keyframes|font-face)\b/.test(content)) {
    return 'css';
  }

  // Markdown patterns
  if (/^#{1,6}\s+.+$/m.test(content) ||
      /^\s*[-*+]\s+/.test(content) && /\[.+\]\(.+\)/.test(content)) {
    return 'markdown';
  }

  return 'plaintext';
}

