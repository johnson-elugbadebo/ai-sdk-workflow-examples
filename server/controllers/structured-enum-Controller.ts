import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';

import { BadRequestError } from '../errors/index';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/structured-enum/generate-enum
export const handleStructuredEnum = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { text } = req.body;
    if (!text) {
      return next(new BadRequestError('Please provide a prompt'));
    }
    console.log({ text });

    const { object } = await generateObject({
      model: openai('gpt-5-mini'), // gpt-5-mini supports enum better
      output: 'enum',
      enum: ['positive', 'negative', 'neutral'],
      prompt: `Classify the sentiment in this text: "${text}"`,
    });

    return res.json({ sentiment: object });
  } catch (error) {
    console.error('Error generating sentiment:', error);
    next(error);
  }
};
