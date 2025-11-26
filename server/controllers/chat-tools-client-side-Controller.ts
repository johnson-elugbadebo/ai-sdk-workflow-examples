import {
  streamText,
  convertToModelMessages,
  stepCountIs,
  experimental_generateImage as generateImage,
} from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';
import { toolsClientSide } from '../utils/types';
import { type ChatMessageClient } from '../utils/types';

// Method: Post
// Endpoint: /api/v1/tools/client-side-tools
// Same code that handles chat messages also handles Images
export const handleMultiModalGenerateImageChatClientSideTools = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: ChatMessageClient[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: convertToModelMessages(messages),
      tools: toolsClientSide,
      stopWhen: stepCountIs(3),
    });

    result.pipeUIMessageStreamToResponse(res);

    // await result.usage.then(usage => {
    //   console.log({
    //     messageCount: messages.length,
    //     inputTokens: usage.inputTokens,
    //     outputTokens: usage.outputTokens,
    //     totalTokens: usage.totalTokens,
    //   });
    // });
  } catch (error) {
    console.error('Error streaming chat completion:', error);
    next(error);
  }
};
