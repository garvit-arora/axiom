# Deployment

## Production topology

- Vercel: `apps/web` Next.js application.
- Render: FastAPI control plane from `render.yaml`.
- MongoDB Atlas: application metadata.
- GitHub Actions: trusted Docker and Harbor execution through `axiom-remote.yml`.

Render does not provide a Docker daemon to the running web service. Production execution therefore uses the GitHub Actions adapter; local Docker remains the canonical development backend.

## Required platform secrets

Render prompts for all `sync: false` values in `render.yaml`. Do not commit them. Vercel requires the Firebase public client values and `NEXT_PUBLIC_API_BASE_URL`, set to the Render service URL.

After both URLs exist, set Render `FRONTEND_ORIGIN` and `CORS_ALLOWED_ORIGINS` to the exact Vercel production origin and redeploy the API.

## Release procedure

### 1. Firebase

1. In Firebase Authentication, enable **Email/Password** and **Google** providers.
2. Register a Web application and copy its public client configuration.
3. In **Project settings > Service accounts**, create a service-account key for the trusted API. Store its `project_id`, `client_email`, and `private_key` as Render secrets; never upload the JSON file to Git.
4. Add `localhost` and the final Vercel hostname under **Authentication > Settings > Authorized domains**.

### 2. MongoDB Atlas

1. Create a database user restricted to the `axiom` database.
2. Allow network access from Render. Atlas `0.0.0.0/0` is convenient but broader than necessary; use a private/static-egress option when the hosting plan supports it.
3. Copy the `mongodb+srv://` connection string and URL-encode special characters in the password.
4. Set the Render `MONGODB_URI` secret. Do not use the local Compose URI in production.

### 3. GitHub Actions execution

1. Create a fine-grained token that can access only `garvit-arora/axiom` and can dispatch/read Actions workflows and download artifacts.
2. Set the Render secrets `GITHUB_TOKEN`, `GITHUB_OWNER=garvit-arora`, `GITHUB_REPOSITORY=axiom`, `GITHUB_WORKFLOW_FILE=axiom-remote.yml`, and `GITHUB_REF=main`.
3. Keep the workflow allow-list in `.github/workflows/axiom-remote.yml`; the API must never accept arbitrary shell commands.

### 4. Deploy the FastAPI control plane on Render

1. In Render, create a **Blueprint** from `https://github.com/garvit-arora/axiom` and select `render.yaml`.
2. Enter every value marked `sync: false`:
   - `MONGODB_URI`
   - `TINKER_API_KEY`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY` (preserve newlines or use escaped `\\n`)
   - `FRONTEND_ORIGIN` and `CORS_ALLOWED_ORIGINS`
   - `GITHUB_TOKEN`
3. Deploy and verify `https://<render-host>/health` returns HTTP 200. Protected endpoints should return HTTP 401 without a Firebase bearer token.

Production configuration is fail-closed: the API will refuse to start when the external database, Firebase Admin identity, exact CORS origin, or GitHub Actions credentials are missing.

### 5. Deploy the Next.js frontend on Vercel

1. Import the same GitHub repository into Vercel.
2. Set **Root Directory** to `apps/web`; Vercel will use `apps/web/vercel.json`.
3. Add these Production and Preview environment variables:
   - `NEXT_PUBLIC_API_BASE_URL=https://<render-host>`
   - all seven `NEXT_PUBLIC_FIREBASE_*` client values from `.env.example` (measurement ID is optional)
4. Deploy, copy the final Vercel hostname, add it to Firebase Authorized Domains, and update the Render CORS/origin secrets to that exact `https://` origin.
5. Redeploy both services after the final origins are known.

### 6. Acceptance checks

1. Open the landing page and register or sign in.
2. Confirm `/dashboard/overview` succeeds only after the API verifies the Firebase ID token.
3. Confirm `GET /health` is public and `GET /evidence/summary` returns 401 without a token.
4. Dispatch both `doctor` and `harbor-smoke` from GitHub Actions and retain the uploaded evidence artifact.
5. Review Render and Vercel logs for secret redaction and CORS errors.

## Local Docker smoke test

```powershell
docker compose up --build -d --wait
Invoke-WebRequest http://127.0.0.1:8000/health
Invoke-WebRequest http://127.0.0.1:3000/
docker compose down
```

Compose publishes MongoDB only on loopback port `27018` by default. Set `MONGODB_HOST_PORT` if that port is occupied. The Compose API uses `mongodb://mongodb:27017` internally. Run the API natively, rather than mounting the host Docker socket into it, when exercising the canonical local-Docker execution backend.
