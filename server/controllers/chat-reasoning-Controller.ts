import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/reasoning/stream-text
export const handleChatReasoning = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: UIMessage[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: convertToModelMessages(messages),
      providerOptions: {
        openai: {
          reasoningEffort: 'low',
          reasoningSummary: 'auto',
        },
      },
    });

    result.pipeUIMessageStreamToResponse(res, { sendReasoning: true });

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
