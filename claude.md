# Muesli.ai

Meeting recording and summarization app. Frontend UI only — no backend yet.

## Tech Stack

- React 18 + TypeScript, Vite (port 8080), Tailwind CSS, shadcn/ui, React Query, react-router-dom v6

## Structure

- `src/components/RecordingInterface.tsx` — MediaRecorder API, Web Audio API visualization
- `src/components/Layout.tsx` — App shell with nav
- `src/components/SummaryCard.tsx` — Meeting summary display
- `src/pages/` — Index (recording), Summaries (mock data), NotFound
- `src/components/ui/` — shadcn/ui components (do not edit directly)

## Path Aliases

`@/` maps to `src/`.

## Design System (src/index.css)

Colors: Primary (deep blue), Secondary (purple), Accent (cyan)
Effects: `.glass`, `.gradient-text`, `.recording-pulse`
