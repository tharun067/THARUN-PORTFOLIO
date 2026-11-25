# Tharun Chava Portfolio

A React and Vite portfolio for selected AI, software, and full-stack engineering work.

## Development

- `npm run dev` starts the local development server.
- `npm run build` creates the production site in `dist`.
- `npm run preview` serves the production build locally.
- `npm test` runs the Navigator's knowledge-routing tests.

## Content

Portfolio copy and project details live in `src/data/portfolio.js`. Keep professional
dates and project claims aligned with the current resume and confirmed updates.
The resume remains at the repository root; the Vite build hook copies it into
`dist` so the resume links work in production.

## Engineering Navigator

The Navigator is a local, deterministic portfolio guide. Its answer rules are in
`src/data/portfolioNavigator.js` and use the same structured portfolio content
as the page. It does not call an LLM or claim to generate open-ended AI answers;
unknown questions get an explicit fallback and relevant section links.