# Credentials

Never commit `.env` or a Firebase service-account JSON file.

For Firebase, register a Web app and copy its public configuration into `NEXT_PUBLIC_FIREBASE_*`. Enable Google and Email/Password providers. For the API, use `GOOGLE_APPLICATION_CREDENTIALS` pointing to a protected file, or the three `FIREBASE_*` Admin variables. Convert escaped `\\n` in a private key only inside the trusted API process.

Local MongoDB uses `mongodb://localhost:27017`. For Atlas, create a least-privilege application user and restrict network access.

Set `LLM_PROVIDER`, `LLM_MODEL`, and one selected-provider credential. Secrets are never passed to benchmark containers.

Remote GitHub execution is optional. Use a fine-grained token limited to the repository with Actions read/write and Contents read permissions.

