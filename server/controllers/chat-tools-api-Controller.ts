import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';
import { type ChatMessageAPI } from '../utils/types';
import { toolsAPI } from '../utils/types';

// Method: Post
// Endpoint: /api/v1/tools/stream-with-tools-api
export const handleChatWithToolsAPI = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: ChatMessageAPI[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: convertToModelMessages(messages),
      tools: toolsAPI,
      stopWhen: stepCountIs(2),
    });

    result.pipeUIMessageStreamToResponse(res);

    await result.usage.then(usage => {
      console.log({
        messageCount: messages.length,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
      });
    });
  } catch (error) {
    console.error('Error streaming chat completion:', error);
    next(error);
  }
};
