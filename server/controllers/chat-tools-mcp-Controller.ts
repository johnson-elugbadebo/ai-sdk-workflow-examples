import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { experimental_createMCPClient } from '@ai-sdk/mcp';
import { openai } from '@ai-sdk/openai';
import { Request, Response, NextFunction } from 'express';
import { type ChatMessage } from '../utils/types';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { tools } from '../utils/types';

// Method: Post
// Endpoint: /api/v1/tools/mcp-tools
export const handleChatWithToolsMCP = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { messages }: { messages: ChatMessage[] } = req.body;
  const httpTransport = new StreamableHTTPClientTransport(
    new URL('https://app.mockmcp.com/servers/myVhvmsIWEnK/mcp'),
    {
      requestInit: {
        headers: {
          Authorization:
            'Bearer mcp_m2m_eatALp3vjy_GJPhizVMA-2K3TEixOyRCf8xboGC2s9U_44c996a225ad475b',
        },
      },
    }
  );

  const mcpClient = await experimental_createMCPClient({
    transport: httpTransport,
  });

  const mcpTools = await mcpClient.tools();
  try {
    const result = streamText({
      model: openai('gpt-5-nano'),
      messages: convertToModelMessages(messages),
      tools: { ...tools, ...mcpTools },
      stopWhen: stepCountIs(2),
      onFinish: async () => {
        await mcpClient.close();
      },
      onError: async error => {
        await mcpClient.close();
        console.error('Error during streaming:', error);
      },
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
