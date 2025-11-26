import { openai } from '@ai-sdk/openai';
import { experimental_generateSpeech as generateSpeech } from 'ai';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/speech/generate-speech

export const handleGenerateSpeech = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { text } = req.body;
  try {
    const { audio } = await generateSpeech({
      model: openai.speech('tts-1'),
      text: text,
    });

    return res
      .set('Content-Type', audio.mediaType || 'audio/mpeg')
      .send(Buffer.from(audio.uint8Array));
  } catch (error) {
    console.error('Error generating speech:', error);
    next(error);
  }
};
