import { openai } from '@ai-sdk/openai';
import { experimental_transcribe as transcribe } from 'ai';

import { BadRequestError } from '../errors/index';
import { Request, Response, NextFunction } from 'express';

// Method: Post
// Endpoint: /api/v1/audio/transcribe-audio
export const handleTranscribeAudio = async function (
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    // Get the audio file from the request
    const audioFile = req.file;

    if (!audioFile) {
      return next(new BadRequestError('Please provide an audio file'));
    }

    // Convert Buffer to Uint8Array
    const uint8Array = new Uint8Array(audioFile.buffer);

    // Transcribe the audio
    const transcript = await transcribe({
      model: openai.transcription('whisper-1'),
      audio: uint8Array,
    });

    return res.json(transcript);
  } catch (error) {
    console.error('Error transcribing audio:', error);
    next(error);
  }
};
