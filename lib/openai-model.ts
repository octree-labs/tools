/**
 * The OpenAI models behind every AI route, in one place so the next model
 * retirement is a one-line change. December 2026: gpt-4o-mini, gpt-4o and
 * gpt-4.1-mini retire on 2027-01-14 and gpt-5 on 2026-12-11.
 *
 * Both are gpt-5.x reasoning models, so every call must send
 * `max_completion_tokens` (not `max_tokens`) and `reasoning_effort: 'none'`:
 * these tools want the LaTeX straight away, and without 'none' the hidden
 * reasoning tokens would eat the completion budget and the bill.
 */

/** Default for conversions and generation. Cheapest current model; OpenAI lists its retirement for 2027-04-01. */
export const OPENAI_MODEL = 'gpt-5.4-nano';

/** For the routes that read images and draw diagrams. No retirement date listed. */
export const OPENAI_MODEL_LARGE = 'gpt-5.4-mini';

/** Fixed request fields for the gpt-5.x chat completions above. */
export const OPENAI_REASONING: { reasoning_effort: 'none' } = { reasoning_effort: 'none' };
