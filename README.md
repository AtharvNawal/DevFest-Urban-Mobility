# DevFest Urban Mobility (RaahAI)

RaahAI, a notice layer for commuters, built at Build with Gemini: Pune Metro Edition.

## Prerequisites

- Node.js 22+
- `ffmpeg` (for voice input conversion in Stage 2)
- Google Cloud SDK (`gcloud`) for Cloud Run deployment

## Local Setup

1. Copy `.env.example` to `.env` and fill in your credentials (never commit `.env`):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:8080` in your browser.

## Run Tests

```bash
npm test
```

## Deploy to Cloud Run

```bash
gcloud run deploy raahai --source . --region asia-south1 --allow-unauthenticated --min-instances 1 --max-instances 1 --set-env-vars GEMINI_API_KEY=...,MAPS_API_KEY=...
```
