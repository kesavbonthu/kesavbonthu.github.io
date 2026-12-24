# Ask Kesav AI

The GitHub Pages frontend remains a static Next.js export. This separately hosted Node.js service owns the model credentials and streams responses to the portfolio.

## Local setup

Use Node.js 24 or later. Copy `services/portfolio-assistant/env.example` to `.env.local` if it does not exist, then set `OPENAI_API_KEY` locally. Git ignores this file. Start the backend with `npm run assistant` and the frontend with `npm run dev`.

Run `npm run test:assistant` to exercise the HTTP and model-adapter behavior with a simulated model. With the real backend running, `npm run smoke:assistant` checks concise answers, work authorization and sponsorship, a verified metric, a follow-up, an unknown fact, a job-description comparison, and out-of-scope questions. It also verifies the backend’s explicit credential-extraction refusal. Run it against another deployment with `npm run smoke:assistant -- https://your-backend.example/chat`. For an alternate approved origin, set `ASSISTANT_SMOKE_ORIGIN` in the shell.

## Production handoff

Host the Node service in an environment that supports streaming HTTP responses. Run `npm run assistant` from the repository root and configure `OPENAI_API_KEY`, `OPENAI_MODEL` if needed, `ASSISTANT_HOST=0.0.0.0` for container hosting, and `ASSISTANT_ALLOWED_ORIGINS=https://kesavbonthu.github.io`. The service accepts the host-provided `PORT` and serves `GET /healthz` without a model request. Disable response buffering on the proxy and run the smoke check against the hosted endpoint.

The static site uses the public Vercel endpoint on `kesavbonthu.github.io`. For an alternate site, supply an HTTPS `NEXT_PUBLIC_ASSISTANT_URL` when building and add the site to the backend allowed origins. The OpenAI key belongs only in the backend environment.

The service caps request size, history, concurrent generations, upload time, generation time, and model output. Its in-memory rate limits apply per process. The daily limit defaults to 300 requests and can be set with `ASSISTANT_DAILY_REQUEST_LIMIT`. Set limits at the hosting edge as well if using multiple replicas or a public ingress. Clear-conversation discards the in-memory browser history. The service does not write conversation logs or request model-side response storage. Model provider data handling still applies.

The approved context combines the curated records in `knowledge.json` with the existing public project and work-history data. The model assesses the latest question in conversational context during the same request. The backend returns a fixed invitation for out-of-scope questions and streams profile answers with approved sources. Review new content before adding facts and revalidate responses against the live model before publishing.

## Vercel deployment

The production backend is a standalone Vercel Node project named `ask-kesav-ai-backend`. Stage only the five runtime files (`start.mjs`, `server.mjs`, `openai.mjs`, `knowledge.mjs`, and `knowledge.json`) under `services/portfolio-assistant/` and the public `data/experience.ts` and `data/projects.ts` files in an isolated directory. At the staging root, use a `server.ts` entry point that imports `./services/portfolio-assistant/start.mjs` and a private package with `"type": "module"` and `"engines": {"node": "24.x"}`. This keeps the static Next.js frontend and local environment files outside the backend deployment.

Link the staging directory to that project with the Vercel CLI. Configure `OPENAI_API_KEY` as a sensitive production variable and set `ASSISTANT_ALLOWED_ORIGINS=https://kesavbonthu.github.io`. Deploy with `vercel deploy --prod`, check `/healthz`, then run the live smoke test against the production `/chat` alias before deploying Pages.
