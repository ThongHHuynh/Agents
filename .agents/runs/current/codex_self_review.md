# Codex Self Review

## Checks

- No fake logos, testimonials, revenue, dates, or customer claims.
- Contact form validates name, company, email, interest, and message.
- `/story` redirects to `/about` for compatibility with task notes.
- README updated.

## Risk

- Contact form is frontend-only and logs to console until a backend is added.

## Verification

- Passed: `npm install`
- Passed: `npm run build`
- Passed: `npm run lint`

## Follow-up

- `npm run lint` currently checks project config files; TypeScript source is checked by `npm run build`.
