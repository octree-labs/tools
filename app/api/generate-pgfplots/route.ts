import { NextRequest } from 'next/server';
import { AI_UNAVAILABLE, aiErrorResponse } from '@/lib/api-error';
import { streamTextResponse } from '@/lib/openai-stream';
import { OPENAI_MODEL_LARGE, OPENAI_REASONING } from '@/lib/openai-model';

export async function POST(request: NextRequest) {
  try {
    const { instructions } = await request.json();

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY || ''}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL_LARGE,
        ...OPENAI_REASONING,
        messages: [
          {
            role: 'user',
            content: `Generate pgfplots code based on these instructions: "${instructions}". 

Create a complete LaTeX document with:
- \\documentclass{standalone} or \\documentclass{article}
- \\usepackage{pgfplots} with \\pgfplotsset{compat=1.18}
- Any necessary TikZ or pgfplots libraries
- Complete \\begin{document}...\\end{document} structure
- Well-commented pgfplots code inside tikzpicture and axis environments
- Use proper plot types (2D plots, 3D plots, bar graphs, scatter plots, etc.)

Return ONLY the complete LaTeX code, no explanations or markdown formatting.`,
          },
        ],
        max_completion_tokens: 10000,
        stream: true,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status, (await response.text().catch(() => '')).slice(0, 500));
      return aiErrorResponse(502, AI_UNAVAILABLE, 'upstream_error');
    }

    return streamTextResponse(response);
  } catch (error) {
    console.error('pgfplots generation error:', error);
    return aiErrorResponse(500, AI_UNAVAILABLE);
  }
}

