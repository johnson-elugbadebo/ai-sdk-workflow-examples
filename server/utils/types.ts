import {
  UIMessage,
  UIDataTypes,
  InferUITools,
  tool,
  experimental_generateImage as generateImage,
} from 'ai';
import { z } from 'zod';
import { openai } from '@ai-sdk/openai';
// import { anthropic } from "@ai-sdk/anthropic";

import ImageKit from 'imagekit';

export interface CustomError extends Error {
  statusCode?: number;
}

// TOOLS 00
export const toolsImage = {
  generateImage: tool({
    description: 'Generate an image',
    inputSchema: z.object({
      prompt: z.string().describe('The prompt to generate an image for'),
    }),
    execute: async ({ prompt }) => {
      const { image } = await generateImage({
        model: openai.imageModel('dall-e-3'),
        prompt,
        size: '1024x1024',
        providerOptions: {
          openai: { style: 'vivid', quality: 'hd' },
        },
      });
      return image.base64;
    },
    toModelOutput: () => {
      // Returning base64 image will exceed the context window of the model. Return a placeholder text instead.
      return {
        type: 'content',
        value: [
          {
            type: 'text',
            text: 'generated image in base64',
          },
        ],
      };
    },
  }),
};

export type ChatToolsImage = InferUITools<typeof toolsImage>;
export type ChatMessageImage = UIMessage<never, UIDataTypes, ChatToolsImage>;

// TOOLS 01
export const toolsWebSearch = {
  web_search_preview: openai.tools.webSearch({}),
};
export type ChatToolsWeb = InferUITools<typeof toolsWebSearch>;
export type ChatMessageWeb = UIMessage<never, UIDataTypes, ChatToolsWeb>;

// TOOLS 02
export const tools = {
  getWeather: tool({
    description: 'Get the weather for a location',
    inputSchema: z.object({
      city: z.string().describe('The city to get the weather for'),
    }),
    execute: async ({ city }) => {
      if (city === 'Gotham City') {
        return '70°F and cloudy';
      } else if (city === 'Metropolis') {
        return '80°F and sunny';
      } else {
        return 'Unknown';
      }
    },
  }),
};
export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

// TOOLS 03
export const toolsAPI = {
  getWeather: tool({
    description: 'Get the weather for a location',
    inputSchema: z.object({
      city: z.string().describe('The city to get the weather for'),
    }),
    execute: async ({ city }) => {
      const response = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${city}`
      );
      const data = await response.json();
      const weatherData = {
        location: {
          name: data.location.name,
          country: data.location.country,
          localtime: data.location.localtime,
        },
        current: {
          temp_c: data.current.temp_c,
          condition: {
            text: data.current.condition.text,
            code: data.current.condition.code,
          },
        },
      };
      return weatherData;
    },
  }),
};
export type ChatToolsAPI = InferUITools<typeof toolsAPI>;
export type ChatMessageAPI = UIMessage<never, UIDataTypes, ChatToolsAPI>;

// TOOLS 04
export const multipleTools = {
  getLocation: tool({
    description: 'Get the location of a user',
    inputSchema: z.object({
      name: z.string().describe('The name of the user'),
    }),
    execute: async ({ name }) => {
      if (name === 'Bruce Wayne') {
        return 'Gotham City';
      } else if (name === 'Clark Kent') {
        return 'Metropolis';
      } else {
        return 'Unknown';
      }
    },
  }),
  getWeather: tool({
    description: 'Get the weather for a location',
    inputSchema: z.object({
      city: z.string().describe('The city to get the weather for'),
    }),
    execute: async ({ city }) => {
      if (city === 'Gotham City') {
        return '70°F and cloudy';
      } else if (city === 'Metropolis') {
        return '80°F and sunny';
      } else {
        return 'Unknown';
      }
    },
  }),
};
export type ChatToolsM = InferUITools<typeof multipleTools>;
export type ChatMessageM = UIMessage<never, UIDataTypes, ChatToolsM>;

// TOOLS 05
const uploadImage = async (image: string) => {
  const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT as string,
  });

  const response = await imagekit.upload({
    file: image, // File content to upload
    fileName: 'generated_image.jpg', // Desired file name
  });

  return response.url;
};

export const toolsClientSide = {
  generateImage: tool({
    description: 'Generate an image',
    inputSchema: z.object({
      prompt: z.string().describe('The prompt to generate an image for'),
    }),
    execute: async ({ prompt }) => {
      const { image } = await generateImage({
        model: openai.imageModel('dall-e-3'),
        prompt,
        size: '1024x1024',
        providerOptions: {
          openai: { style: 'vivid', quality: 'hd' },
        },
      });

      const imageUrl = await uploadImage(image.base64);

      return imageUrl;
    },
  }),
  changeBackground: tool({
    description: 'Replace image background with AI-generated scenes based on text prompt',
    inputSchema: z.object({
      imageUrl: z.string().describe('URL of the uploaded image'),
      backgroundPrompt: z
        .string()
        .describe(
          'Description of the new background (e.g., "tropical beach sunset", "modern office", "mountain landscape")'
        ),
    }),
    outputSchema: z.string().describe('The transformed image URL'),
    // no execute function because this executes on client side
  }),
  removeBackground: tool({
    description: 'Remove the background of an image',
    inputSchema: z.object({
      imageUrl: z.string().describe('URL of the uploaded image'),
    }),
    outputSchema: z.string().describe('The transformed image URL'),
  }),
};

export type ChatToolsClient = InferUITools<typeof toolsClientSide>;
export type ChatMessageClient = UIMessage<never, UIDataTypes, ChatToolsClient>;

// message-metadata
// Define your metadata schema
export const messageMetadataSchema = z.object({
  createdAt: z.number().optional(),
  totalTokens: z.number().optional(),
});

export type MessageMetadata = z.infer<typeof messageMetadataSchema>;

// Create a typed UIMessage
export type MyUIMessage = UIMessage<MessageMetadata>;
