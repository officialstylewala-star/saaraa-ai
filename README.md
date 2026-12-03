# SAARAA AI — Web starter

A responsive React/Vite web app with a stylized 3D assistant avatar, browser microphone input, browser speech fallback, camera preview, chat history stored in the browser, and a secure server-side AI/TTS proxy.

## Requirements
- Node.js 20 or newer
- An OpenAI-compatible chat API key for real online AI
- Optional Fish Audio API key and voice reference ID for premium TTS

## Run locally
1. Extract this folder.
2. Run `npm install`
3. Copy `.env.example` to `.env` and add your provider keys.
4. Run `npm run dev`
5. Open `http://localhost:5173`

The Vite development server proxies API calls only when configured below. For easiest development, run the Express API at port 8787 and set Vite proxy in `vite.config.ts` (see note below).

## Production build
- `npm run build`
- `npm start` serves `dist` and the API on port 8787.
- Deploy to a Node.js host (Render, Railway, Fly.io, etc.) and set environment variables there. Static-only hosting cannot run the private API routes in `server/index.js`.

## Environment variables
- `AI_API_KEY` — required for real AI chat
- `AI_BASE_URL` — optional, defaults to `https://api.openai.com/v1`
- `AI_MODEL` — optional, defaults to `gpt-4o-mini`
- `FISH_AUDIO_API_KEY` — optional, for Fish Audio TTS
- `FISH_AUDIO_REFERENCE_ID` — optional Fish Audio voice reference
- `PORT` — optional, defaults to 8787

Never put API keys in frontend code or commit your `.env` file.

## Current implementation notes
- The camera preview and MediaPipe facial-expression estimate are permission-based and are not recorded or uploaded by this starter. Camera access requires localhost or HTTPS.
- The avatar is a procedural 3D character built from Three.js meshes, not a photorealistic downloaded model.
- Voice input uses the browser SpeechRecognition API where supported; browser support varies.
- Browser speech synthesis is used as fallback if Fish Audio is not configured.
- Conversation history is saved in localStorage on the current browser only. It is not cloud-synced.
- Facial emotion analysis, true realtime streaming conversation, and persistent cross-device memory are not implemented in this first starter yet.
