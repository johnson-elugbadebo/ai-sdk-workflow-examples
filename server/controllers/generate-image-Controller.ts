import { openai } from '@ai-sdk/openai';
import { experimental_generateImage as generateImage } from 'ai';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/image/generate-image

export const handleGenerateImage = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { prompt } = await req.body;
  try {
    const { image } = await generateImage({
      model: openai.imageModel('dall-e-3'),
      prompt,
      size: '1024x1024',
      providerOptions: {
        openai: { style: 'vivid', quality: 'hd' },
      },
    });

    return res.json({ data: image.base64 });
  } catch (error) {
    console.error('Error generating image:', error);
    next(error);
  }
};
