import { NextRequest } from 'next/server';
import { parseConvertRequest, type UploadKind } from '@/lib/convert-input';
import { streamTextResponse } from '@/lib/openai-stream';
import { OPENAI_MODEL, OPENAI_REASONING } from '@/lib/openai-model';

// PDFs take longer than a single handwritten equation.
export const maxDuration = 60;

const MODEL = OPENAI_MODEL;

const PROMPTS: Record<UploadKind, string> = {
  image:
    'Convert this handwritten mathematical expression to a complete LaTeX document. Include \\documentclass{article}, necessary packages (amsmath, amssymb, etc.), and wrap the math in \\begin{document}...\\end{document}. Return ONLY the complete LaTeX code, no explanations or markdown formatting.',
  pdf:
    'Convert this PDF document to a complete, compilable LaTeX document that reproduces its content: headings as sections, paragraphs, lists, tables (tabular) and all mathematics (inline and display, using amsmath). Include \\documentclass{article}, the packages you need (amsmath, amssymb, graphicx, etc.) and \\begin{document}...\\end{document}. Replace figures with a short placeholder comment. The document must compile with pdflatex. Return ONLY the LaTeX code, no explanations or markdown code fences.',
};

const MAX_TOKENS: Record<UploadKind, number> = { image: 2000, pdf: 12000 };

function jsonError(status: number, code: string, error: string) {
  return Response.json({ error, code }, { status });
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, 'invalid_json', 'The request body must be JSON.');
  }

  const input = parseConvertRequest(body);
  if (!input.ok) return jsonError(input.status, input.code, input.error);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('convert: OPENAI_API_KEY is not set');
    return jsonError(503, 'not_configured', 'Conversion is temporarily unavailable.');
  }

  const filePart =
    input.kind === 'pdf'
      ? { type: 'file', file: { filename: input.filename, file_data: input.dataUrl } }
      : { type: 'image_url', image_url: { url: input.dataUrl } };

  let response: Response;
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        ...OPENAI_REASONING,
        messages: [{ role: 'user', content: [{ type: 'text', text: PROMPTS[input.kind] }, filePart] }],
        max_completion_tokens: MAX_TOKENS[input.kind],
        stream: true,
      }),
    });
  } catch (error) {
    console.error('convert: OpenAI request failed', error);
    return jsonError(502, 'upstream_error', 'The conversion service could not be reached. Please try again.');
  }

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => '');
    console.error('convert: OpenAI API error', response.status, detail.slice(0, 500));
    return jsonError(
      502,
      'upstream_error',
      input.kind === 'pdf'
        ? 'We could not convert this PDF. Try a smaller PDF, or open it in Octree to convert it.'
        : 'We could not convert this image. Please try again.',
    );
  }

  return streamTextResponse(response);
}
