import { NextRequest } from 'next/server';
import { AI_UNAVAILABLE, aiErrorResponse } from '@/lib/api-error';
import { streamTextResponse } from '@/lib/openai-stream';
import { OPENAI_MODEL, OPENAI_REASONING } from '@/lib/openai-model';

export async function POST(request: NextRequest) {
  try {
    const { mermaid } = await request.json();

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY || ''}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        ...OPENAI_REASONING,
        messages: [
          {
            role: 'user',
            content: `Convert this Mermaid diagram syntax to a complete LaTeX document using TikZ. Include:
- \\documentclass{standalone} or \\documentclass{article}
- \\usepackage{tikz} and necessary TikZ libraries
- Complete \\begin{document}...\\end{document} structure
- Properly formatted TikZ code that recreates the Mermaid diagram
- IMPORTANT: Position all nodes properly using positioning syntax like "below of=", "right of=", coordinates, or positioning library
- Ensure nodes don't overlap by specifying explicit positions
- Use proper node distance and spacing

Return ONLY the complete LaTeX code, no explanations or markdown formatting.

Mermaid input:
${mermaid}`,
          },
        ],
        max_completion_tokens: 2000,
        stream: true,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status, (await response.text().catch(() => '')).slice(0, 500));
      return aiErrorResponse(502, AI_UNAVAILABLE, 'upstream_error');
    }

    return streamTextResponse(response);
  } catch (error) {
    console.error('Mermaid conversion error:', error);
    return aiErrorResponse(500, AI_UNAVAILABLE);
  }
} 