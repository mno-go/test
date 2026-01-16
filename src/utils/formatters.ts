/**
 * Format JSON content with pretty-printing.
 * Returns null if content is not valid JSON.
 */
export function formatJson(content: string): string | null {
  try {
    const parsed = JSON.parse(content);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return null;
  }
}

/**
 * Format XML content with proper indentation.
 * Returns null if content is not valid XML.
 */
export function formatXml(content: string): string | null {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'application/xml');
    
    // Check for parse errors
    const parseError = doc.querySelector('parsererror');
    if (parseError) {
      return null;
    }

    // Use XMLSerializer and add proper indentation
    const serializer = new XMLSerializer();
    const xmlString = serializer.serializeToString(doc);
    
    // Indent the XML
    return indentXml(xmlString);
  } catch {
    return null;
  }
}

/**
 * Add proper indentation to XML string.
 */
function indentXml(xml: string): string {
  const PADDING = '  ';
  let result = '';
  let indent = 0;

  // Split by tags
  const parts = xml.replace(/>\s*</g, '><').split(/(<[^>]+>)/);
  
  for (const part of parts) {
    if (!part.trim()) continue;
    
    if (part.startsWith('</')) {
      // Closing tag - decrease indent before
      indent = Math.max(0, indent - 1);
      result += PADDING.repeat(indent) + part + '\n';
    } else if (part.startsWith('<?') || part.startsWith('<!')) {
      // Declaration or doctype
      result += part + '\n';
    } else if (part.startsWith('<') && part.endsWith('/>')) {
      // Self-closing tag
      result += PADDING.repeat(indent) + part + '\n';
    } else if (part.startsWith('<')) {
      // Opening tag - add then increase indent
      result += PADDING.repeat(indent) + part + '\n';
      indent++;
    } else {
      // Text content
      result += PADDING.repeat(indent) + part.trim() + '\n';
    }
  }

  return result.trim();
}

/**
 * Check if content can be formatted as JSON.
 */
export function canFormatJson(content: string): boolean {
  const trimmed = content.trim();
  if (!(trimmed.startsWith('{') || trimmed.startsWith('['))) {
    return false;
  }
  try {
    JSON.parse(trimmed);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if content can be formatted as XML.
 */
export function canFormatXml(content: string): boolean {
  const trimmed = content.trim();
  if (!trimmed.startsWith('<')) {
    return false;
  }
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, 'application/xml');
    return !doc.querySelector('parsererror');
  } catch {
    return false;
  }
}

