# Deploying revengeFI beta

## Backend (Render / Heroku / any container host)
1. Build Docker image (optional):
   ```
   docker build -t revengefi-backend:latest backend
   ```
2. Use Render / Heroku / Fly / Railway to deploy the Dockerfile or the Flask app.
3. Environment variables:
   - OPENAI_API_KEY (optional for live AI)
   - HELIUS_RPC_URL (recommended for real Solana data)
   - HELIUS_API_KEY (if using Helius REST endpoints)
4. For Render: create a new Web Service, connect to this repo, and set the start command:
   ```
   flask run --host=0.0.0.0 --port=10000
   ```
   and set PORT env to 10000 (Render provides `$PORT` automatically).

## Frontend (Vercel / Netlify)
1. In `frontend`, run `npm run build`.
2. Deploy dist folder to Vercel / Netlify.
3. Set environment variable `API_BASE` or configure the frontend to call your backend URL.

## Notes
- For production, obtain a robust RPC (Helius / QuickNode / Alchemy) and set HELIUS_RPC_URL accordingly.
- Add rate-limiting and caching for backend RPC calls.
- Secure OpenAI key and monitor usage.
