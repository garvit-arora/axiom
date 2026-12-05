# Credential status

## Configured

- Firebase public Web configuration for project `axiom-ba4c5` is stored in ignored local environment files.
- Local API, MongoDB, artifact, workspace, execution, and solver defaults are stored in `.env`.

Firebase Web API keys are public client identifiers. Security depends on Firebase Authentication rules, authorized domains, backend token verification, and database authorization—not on hiding this browser configuration.

## Required for protected backend operations

Choose one Firebase Admin approach:

- `GOOGLE_APPLICATION_CREDENTIALS`: absolute path to a protected Firebase service-account JSON file; or
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`.

Do not send or commit the service-account file. Keep it outside the repository and place only its local path in `.env`.

## Model provider: Tinker

Axiom currently uses only Thinking Machines Lab Tinker through its OpenAI-compatible inference endpoint.

```env
LLM_PROVIDER=tinker
LLM_MODEL=thinkingmachines/Inkling-Small:peft:262144:sampling-nvfp4
LLM_BASE_URL=https://tinker.thinkingmachines.dev/services/tinker-prod/oai/api/v1
TINKER_API_KEY=
```

Create the key in the Tinker console and place it directly in the ignored `.env`. Axiom will use `TINKER_API_KEY` as the provider credential; OpenAI, Anthropic, and Gemini keys are not required.

## Required by feature

- MongoDB Atlas: the supplied `learning-shard` seed-list URI is configured in the ignored `.env`. Replace `<db_password>` locally with the URL-encoded password for database user `garvit`.
- LLM generation: `TINKER_API_KEY`.
- GitHub Actions execution: `GITHUB_TOKEN`, `GITHUB_OWNER`, and `GITHUB_REPOSITORY`. Workflow name/ref already have defaults.
- GitHub webhooks: `GITHUB_WEBHOOK_SECRET` only if webhook delivery is enabled.

## Console configuration still required

- Enable Email/Password and Google providers in Firebase Authentication.
- Add local and deployed application hosts to Firebase Authorized Domains.
- Configure email templates for verification and password reset.

