import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';
import { type ChatMessageWeb } from '../utils/types';
import { toolsWebSearch } from '../utils/types';

// Method: Post
// Endpoint: /api/v1/tools/stream-with-tools-webSearch
export const handleChatWithToolsWebSearch = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: ChatMessageWeb[] } = req.body;
  try {
    const result = streamText({
      model: openai.responses('gpt-5-nano'),
      messages: convertToModelMessages(
        messages.map(msg => ({
          ...msg,
          parts: msg.parts.filter(part => part.type !== 'reasoning'),
        }))
      ),
      tools: toolsWebSearch,
      // stopWhen: stepCountIs(2),
      // Add this to request sources:
    });

    console.log(`RESULT -->`, result);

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
