# Developer Notes

## Architecture Preference
Frontend first.

Preferred stack:
- React
- TypeScript
- Tailwind CSS
- Vite

## Agent Pipeline
1. Gemini creates or updates task.
2. Codex implements.
3. Codex self-verifies.
4. Gemini reviews and steers.
5. User approves.

## Important Rule
Only Codex edits code.
Gemini only edits .agents notes/task/review files.

