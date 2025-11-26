import { StatusCodes } from 'http-status-codes';
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { BadRequestError } from '../errors/index';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/completion/generate-text
export const handleCompletion = async function (req: Request, res: Response, next: NextFunction) {
  const { prompt } = req.body;
  if (!prompt) {
    return next(new BadRequestError('Please provide a prompt'));
  }
  try {
    const { text } = await generateText({
      model: openai('gpt-5-nano'),
      prompt,
    });

    return res.json({ text });
  } catch (error) {
    console.error('Error generating text:', error);
    next(error);
  }
};
