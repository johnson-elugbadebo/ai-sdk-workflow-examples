import {
  UIMessage,
  UIDataTypes,
  streamText,
  InferUITools,
  convertToModelMessages,
  tool,
  stepCountIs,
  experimental_generateImage as generateImage,
} from 'ai';
import { openai } from '@ai-sdk/openai';
// import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { toolsImage } from '../utils/types';
import { type ChatMessageImage } from '../utils/types';

// Method: Post
// Endpoint: /api/v1/tools/multi-modal-chat-generate-image
// Same code that handles chat messages also handles Images
export const handleMultiModalGenerateImageChat = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: ChatMessageImage[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: convertToModelMessages(messages),
      tools: toolsImage,
      stopWhen: stepCountIs(2),
    });

    // Few shot learning
    // messages: [
    //   {
    //     role: 'system',
    //     content: 'Convert user questions about React into examples.',
    //   },
    //   {
    //     role: 'user',
    //     content: 'How to toggle a boolean?',
    //   },
    //   {
    //     role: 'assistant',
    //     content:
    //       'const [isOpen, setIsOpen] = useState(false);\nconst toggle = () => setIsOpen(!isOpen)',
    //   },
    //   ...convertToModelMessages(messages),
    // ],
    // console.log('Streaming started'); // Add this

    // Set headers for streaming
    // res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    // res.setHeader('Transfer-Encoding', 'chunked');

    // Stream text chunks
    // for await (const textPart of result.textStream) {
    // res.write(textPart);
    // }

    // res.end();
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
