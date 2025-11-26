// import { StatusCodes } from 'http-status-codes';
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { BadRequestError } from '../errors/index';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/stream/stream-text
export const handleStream = async function (req: Request, res: Response, next: NextFunction) {
  const { prompt } = req.body;
  if (!prompt) {
    return next(new BadRequestError('Please provide a prompt'));
  }
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      prompt,
    });

    // Log token usage after streaming completes
    result.usage.then(usage => {
      console.log({
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
      });
    });

    return result.pipeUIMessageStreamToResponse(res);
  } catch (error) {
    console.error('Error streaming text:', error);
    next(error);
  }
};
