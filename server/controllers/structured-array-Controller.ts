import { openai } from '@ai-sdk/openai';
import { BadRequestError } from '../errors/index';
import { Request, Response, NextFunction } from 'express';
import { streamObject } from 'ai';
import { pokemonSchema } from '../../shared/schema/structured-array-Schema.js';

// Method: Post
// Endpoint: /api/v1/structured-array/stream-array
export const handleStructuredArray = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { type } = req.body;
  if (!type) {
    return next(new BadRequestError('Please provide a prompt'));
  }
  console.log({ type });

  try {
    const result = streamObject({
      model: openai('gpt-5-nano'),
      output: 'array',
      schema: pokemonSchema,
      prompt: `Generate a list of 5 ${type} type pokemon`,
    });

    // Log token usage after streaming completes
    result.usage.then(usage => {
      console.log({
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
      });
    });

    const response = result.toTextStreamResponse();

    // Copy headers
    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    // Stream the response body
    const reader = response.body?.getReader();
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
      res.end();
    }
  } catch (error) {
    console.error('Error streaming text:', error);
    next(error);
  }
};
