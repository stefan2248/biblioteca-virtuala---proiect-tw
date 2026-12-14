# Stage 9 - AI Usage Log

## Tool used

Codex (OpenAI), with terminal commands, PDF extraction/rendering and browser automation.

## User requests and constraints

- Implement Stage 9 directly in the existing Biblioteca Virtuala project using the supplied guide.
- Preserve the existing structure, UI, naming, previous functionality and automatic test markers.
- Adapt the TaskFlow examples to `/carti`, `title`, `read` and the existing book formats.
- Do not create another project backup; the owner already saved the project.
- Do not publish to GitHub; the owner will handle publication manually.

## Assistance provided

- Read all 12 PDF pages, including figures, tables, the file appendix and S9-R1 through S9-R7.
- Inspected source files, README, Git history and the local changes to `frontend/db.json`.
- Created an Express 5 backend with cors, an in-memory book array and five REST routes.
- Added server validation, field whitelisting, partial PATCH validation and ID checks.
- Added JSON parsing, the health endpoint, a JSON 404 response and centralized error handling.
- Updated only error reading in the frontend API helper; existing UI components and CSS were preserved.
- Removed json-server, its script and db.json as explicitly required by the guide.
- Installed the necessary backend dependencies and updated the frontend lockfile.
- Updated the English README and this log to reflect the actual implementation and checks.

## Verification actually performed

- `npm ci` completed successfully in both backend and frontend.
- `npm run dev` started Express on port 3001; the frontend was restored to dev mode on port 5173.
- The first frontend npm ci attempt encountered a Windows file lock from the running
  preview server. Stopping that project process released the native module; npm ci,
  lint and the production build then passed.
- 57 HTTP checks used curl.exe: REST success codes, invalid and empty titles, title length,
  invalid types and formats, read validation, malformed JSON, missing bodies, invalid IDs,
  missing/deleted books, defaults, unknown fields, unknown routes and CORS preflight.
- The automatic check payload defined by tw.json passed validation.
- Frontend `npm run lint` and the production build with VITE_API_URL=http://localhost:3001 passed.
- 10 Chrome browser scenarios tested the production build on localhost:5173: initial data,
  form validation, adding, disabled submit while saving, reading status, counters, frontend
  reload, detail data, strikethrough, navigation, Not Found, deleting and light/dark theme.
- Two additional browser scenarios verified that an actual API 400 message appears in
  the form without losing its title, and that non-JSON 503 responses use the fallback.
- The details page displayed the actual server error for a missing book.
- Direct backend checks verified app import without listening, generic internal 500
  responses, 400 messages, PORT/CORS overrides and loss of in-memory changes on restart.
- The README PowerShell curl JSON-pipe commands passed POST/PATCH/invalid POST/DELETE checks.
- There were no CORS errors or failed fetches in these browser scenarios.
- Screenshots of the light and dark themes were inspected.
- Temporary test books were removed; no automated test scripts were added to the repository.

## Observations

- The first browser test used an immediate checkbox state assertion. It was changed to
  wait for the existing asynchronous PATCH update; no component change was needed.
- The Not Found test was aligned with the actual existing text, `Pagina nu exista`.
- A pre-existing missing favicon and four reported frontend dependency vulnerabilities
  were recorded separately and not repaired outside the scope of Stage 9.
- In-memory changes survive frontend reloads but are reset by a backend restart, as required.
- The guide's two commits are prepared locally. No git push is performed.
- GitHub publication is intentionally pending at the owner's request. It is not marked complete.
