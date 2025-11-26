# AI SDK Tutorial Repository

A comprehensive full-stack TypeScript monorepo demonstrating the **Vercel AI SDK** capabilities through practical examples. This project showcases various AI features including text generation, structured output, multi-modal AI, and advanced tool calling.

## 🚀 Features

### Text Generation
- **Completion**: Basic text completion with AI models
- **Streaming**: Real-time streaming responses
- **Chat**: Interactive chat interfaces with conversation history

### Structured Output
- **Object Generation**: Generate structured data with Zod schemas
- **Array Generation**: Create arrays of structured objects
- **Enum Generation**: Generate enum-based responses

### Multi-Modal AI
- **Image Generation**: Create images from text prompts
- **Speech Synthesis**: Convert text to speech
- **Audio Transcription**: Transcribe audio files to text
- **Multi-Modal Chat**: Chat with support for images and other media

### Advanced Features
- **Tool Calling**:
  - Client-side tool execution
  - API-based tools
  - Model Context Protocol (MCP) integration
  - Web search integration
  - Multiple tool orchestration
- **Reasoning Models**: Extended thinking and reasoning capabilities
- **Provider Management**: Switch between different AI providers
- **Metadata Handling**: Access and manage chat metadata

## 🛠 Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - Type-safe JavaScript

### AI Integration
- **Vercel AI SDK** - AI integration framework
- **OpenAI** - Primary AI provider
- Support for multiple AI providers

## 📁 Project Structure

```
ai-sdk/
├── client/          # React frontend application
│   ├── src/
│   │   ├── components/  # React components for each feature
│   │   ├── services/    # API service layer
│   │   └── utils/       # Utility functions and types
│   └── ...
├── server/          # Express.js backend
│   ├── controllers/ # Route controllers for each feature
│   ├── routes/      # API route definitions
│   ├── config/      # Configuration files
│   └── utils/       # Utility functions and types
├── shared/          # Shared code between client and server
│   └── schema/      # Zod schemas for structured output
└── ...
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Yarn package manager
- OpenAI API key (or other AI provider credentials)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-sdk
```

2. Install dependencies:
```bash
yarn install
```

3. Set up environment variables:

Create `.env` files in both `client/` and `server/` directories:

**server/.env**:
```env
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_api_key_here
```

**client/.env**:
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development servers:

```bash
# Terminal 1 - Start the backend
cd server
yarn dev

# Terminal 2 - Start the frontend
cd client
yarn dev
```

5. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📚 API Endpoints

- `/api/v1/completion` - Text completion
- `/api/v1/stream` - Streaming text generation
- `/api/v1/chat` - Chat with conversation history
- `/api/v1/reasoning` - Reasoning models
- `/api/v1/tools` - Tool calling endpoints
- `/api/v1/structured-data` - Structured object generation
- `/api/v1/structured-array` - Structured array generation
- `/api/v1/structured-enum` - Enum generation
- `/api/v1/image` - Image generation
- `/api/v1/audio` - Audio transcription
- `/api/v1/speech` - Speech synthesis

## 🎯 Use Cases

This repository is ideal for:
- Learning the Vercel AI SDK
- Understanding AI integration patterns
- Building AI-powered applications
- Exploring different AI capabilities
- Testing various AI providers

## 📖 Learn More

- [Vercel AI SDK Documentation](https://sdk.vercel.ai/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
