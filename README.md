# Secure Application Integration

A beginner-friendly full-stack internship submission demonstrating a frontend connected to a protected API, client/server validation, loading and failure states, retry, rate limiting, secure headers, and parameterized database queries.

## Stack
- Frontend: React + Vite
- API: Node.js + Express
- Validation: Zod (client and server)
- Database: SQLite via `better-sqlite3` (parameterized statements)
- Security: Helmet, CORS allowlist, express-rate-limit
- Tests: Node's built-in test runner + Supertest

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).
The API runs on `http://localhost:4000`.

## Run tests

```bash
npm test
```

## API
- `GET /api/applications` — returns application records. Supports `?status=pending` and `?search=...`.
- `POST /api/applications` — creates an application after server-side validation.
- `GET /api/health` — health check.

Example request:

```bash
curl -X POST http://localhost:4000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Aarav Sharma","email":"aarav@example.com","role":"Frontend Intern","message":"I enjoy building accessible web apps."}'
```

## Security decisions
1. API requests are rate-limited.
2. Helmet sets standard HTTP security headers.
3. CORS accepts only the configured frontend origin.
4. Zod validates and bounds all user input on the server.
5. SQL statements use placeholders; user input is never concatenated into SQL.
6. The UI displays safe, generic error messages and supports retry.
7. No secrets are committed; configure values through environment variables.

## Submission contents
- `client/` — frontend
- `server/` — API, SQLite data access, and tests
- `docs/test-report.md` — test evidence and manual test cases
- `docs/security-checklist.md` — short security checklist

## Deploy / create your proof link
This workspace cannot publish a public GitHub repository or deploy a hosted URL on your behalf. To create the required single proof link:
1. Create a public GitHub repository.
2. Upload the contents of this project folder (not the ZIP file itself, if you prefer GitHub's file view).
3. Push the repository and copy its URL, e.g. `https://github.com/YOUR-USERNAME/secure-application-integration`.
4. Paste that repository URL into the internship submission field.

For a live demo, deploy the API and frontend separately (for example, Render + Vercel) and add both URLs to this README.
