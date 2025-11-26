import { streamText, convertToModelMessages, UIMessage } from 'ai';
import { Request, Response, NextFunction } from 'express';
import { registry } from '../utils/models';

// Method: Post
// Endpoint: /api/v1/chat/provider-management
export const handleProviderMgmtChat = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { messages }: { messages: UIMessage[] } = req.body;

    const result = streamText({
      model: registry.languageModel('openai:fast'),
      messages: convertToModelMessages(messages),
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
