# revengeFI - Beta-ready repo (Angular frontend + Flask backend + Docker + Deploy guide)

This repo contains a ready-to-run scaffold for the revengeFI beta:
- Angular frontend (CLI-compatible)
- Flask backend with Helius/RPC scanning and OpenAI integration
- Dockerfile for the backend
- deploy.md with instructions for deploying backend to Render or similar

**Quick local run**
1. Backend:
   - python3 -m venv venv
   - source venv/bin/activate
   - pip install -r backend/requirements.txt
   - export OPENAI_API_KEY="sk-..."
   - export HELIUS_RPC_URL="https://mainnet.helius-rpc.com"  # optional
   - cd backend
   - flask run --port 5000

2. Frontend:
   - cd frontend
   - npm install
   - ng serve --open

