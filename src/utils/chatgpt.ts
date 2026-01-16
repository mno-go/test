import type { ComparisonResult } from '../types';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY as string;

const SYSTEM_PROMPT = `You are a semantic comparison engine. Your task is to compare two pieces of text or code and identify MEANINGFUL differences only.

IGNORE these differences entirely:
- Formatting and whitespace changes
- JSON key ordering differences
- XML attribute ordering differences
- Variable naming differences (unless they change meaning)
- Minor refactoring that doesn't change behavior
- Comment-only changes

FOCUS ON these meaningful differences:
- Missing or extra fields/properties
- Changed values or data
- Structural changes that affect behavior
- Logic changes
- Contradictions in intent or meaning
- Type changes
- API signature changes

You MUST respond with VALID JSON ONLY. No text before or after the JSON.

Response schema:
{
  "detectedTypeA": "json | xml | csharp | javascript | typescript | python | yaml | sql | text | other",
  "detectedTypeB": "json | xml | csharp | javascript | typescript | python | yaml | sql | text | other",
  "summary": "Short summary of meaningful differences (or 'No meaningful differences found' if identical)",
  "differences": [
    {
      "category": "added | removed | changed | contradiction | structural",
      "location": "json path | xml path | method name | line reference | logical section",
      "description": "Clear human-readable explanation of the difference",
      "impact": "low | medium | high"
    }
  ]
}

Rules:
- differences array may be empty if no meaningful differences exist
- Do NOT include formatting-only differences
- Be concise but precise in descriptions
- Use appropriate location format based on content type`;

const USER_PROMPT_TEMPLATE = `Compare these two inputs semantically:

=== INPUT A ===
{INPUT_A}

=== INPUT B ===
{INPUT_B}

Analyze and respond with JSON only.`;

export async function compareWithChatGpt(
  inputA: string,
  inputB: string
): Promise<ComparisonResult> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key is not configured. Set VITE_OPENAI_API_KEY at build time.');
  }

  const userPrompt = USER_PROMPT_TEMPLATE
    .replace('{INPUT_A}', inputA)
    .replace('{INPUT_B}', inputB);

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.1,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `OpenAI API error: ${response.status} ${response.statusText}${
        errorData.error?.message ? ` - ${errorData.error.message}` : ''
      }`
    );
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('No response content from ChatGPT');
  }

  // Parse the JSON response strictly
  try {
    const result: ComparisonResult = JSON.parse(content.trim());
    
    // Validate required fields
    if (!result.detectedTypeA || !result.detectedTypeB || 
        typeof result.summary !== 'string' || !Array.isArray(result.differences)) {
      throw new Error('Invalid response structure');
    }

    return result;
  } catch (parseError) {
    throw new Error(`Failed to parse ChatGPT response as JSON: ${parseError}`);
  }
}

export function getComparisonPrompt(): { system: string; user: string } {
  return {
    system: SYSTEM_PROMPT,
    user: USER_PROMPT_TEMPLATE,
  };
}

