import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/chat/chat-text
export const handleChat = async function (req: Request, res: Response, next: NextFunction) {
  const { messages }: { messages: UIMessage[] } = req.body;
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: [
        {
          role: 'system',
          content: 'Convert user questions about React into examples.',
        },
        {
          role: 'user',
          content: 'How to toggle a boolean?',
        },
        {
          role: 'assistant',
          content:
            'const [isOpen, setIsOpen] = useState(false);\nconst toggle = () => setIsOpen(!isOpen)',
        },
        ...convertToModelMessages(messages),
      ],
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
