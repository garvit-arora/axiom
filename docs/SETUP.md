# Setup

Required: Python 3.12 or 3.13 for the official execution environment, Node.js 24 LTS, Docker Desktop using Linux containers on Windows, and Git. PowerShell environments that block `npm.ps1` can invoke `npm.cmd`.

Create `.env` from `.env.example`. Optional integrations remain unset until used. Start Docker Desktop before `docker compose up --build`; `axiom doctor` exits with code 2 while the daemon is unavailable.

The current host has Python 3.14.8. Axiom core permits it for local development, but official Harbor validation will use a pinned Python 3.12 environment to avoid unsupported dependency combinations.

