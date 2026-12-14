# Biblioteca Virtuală

A web application for managing a personal collection of books.
Users can keep track of the books they have read or want to read.

## Data model

| Field | Type | Notes |
| --- | --- | --- |
| title | text | required, max 100 chars |
| read | boolean | toggled from the list, default false |
| format | fixed values | fizica, digital, audiobook |
| category | relation | fictiune, stiinta, biografie |
| user | relation | the owner of the item (from week 11) |

Sample data used across all stages:

1. Ion, unread, fizica
2. Moara cu Noroc, read, digital
3. Enigma Otiliei, unread, audiobook


## Stage 2: data logic

Plain JavaScript, no DOM. `carti.js` holds the array and the functions
that read and change it. Results are printed in the browser console (F12).

## AI usage

| Tool | Used for |
| --- | --- |
| ChatGPT | Understanding project requirements and guidance for Stages 1 and 2 |

Details per stage: see the `ai-log/` folder.


## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.

## How to run

From the repository root, use two separate terminals. Tested with Node.js 24 and npm 11.

Terminal 1 (Express API, port 3001):

```bash
cd backend
npm install
npm run dev
```

Terminal 2 (React frontend, port 5173):

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Stop any old json-server process using port 3001 first.
`npm start` in `backend/` starts the same API without watch mode. With the committed
lockfiles, `npm ci` can be used instead of `npm install` in both folders.

Backend settings are documented in `backend/.env.example`: `PORT=3001` and
`CORS_ORIGIN=http://localhost:5173`. Set environment variables in the terminal to
override the defaults; `.env` is not loaded automatically. The frontend API URL is
configured through `VITE_API_URL` in `frontend/.env.example`.

Use `localhost:5173`, since `127.0.0.1:5173` is a different origin for CORS.

## Stage 4: React components

The application uses reusable React components:
- `App.jsx` - main application component.
- `CarteList.jsx` - displays the list of books.
- `CarteCard.jsx` - displays each book with its title, format and reading status.

The interface is styled using `App.css`.

## Stage 5: State and events

The application uses React `useState` to manage the book collection and the selected theme.

Implemented features:
- Mark books as read or unread using a checkbox.
- Delete books from the collection.
- Automatically update the total number of books and unread books.
- Switch between light and dark themes.

The book list is updated without reloading the page.

## Stage 6: data from a mock API

Historical stage: the mock API and commands below describe Stage 6. Since Stage 9,
json-server and `db.json` have been removed. Use the current instructions under
[How to run](#how-to-run).

The book list is served by json-server from `db.json`. The app fetches the books on load using `useEffect` and displays a loading message or an error message when necessary.

### How to run

Run the following commands in two separate terminals, inside the `frontend` folder:

```bash
npm run api
```

```bash
npm run dev
```

The API runs at `http://localhost:3001/carti` and the React application at `http://localhost:5173`.

## Stage 7: Form and validation

The application now includes a form for adding new books.

Implemented features:
- Add books using a controlled React form.
- Validate the title (required, maximum 100 characters).
- Select the book format: fizica, digital or audiobook.
- Display validation and API errors without using alerts.
- Disable the submit button while saving.
- Save new books using POST requests.
- Update reading status using PATCH requests.
- Delete books using DELETE requests.
- Keep all changes after refreshing the page.
- Use `data-testid` attributes for automated testing.

The application communicates with the json-server API through `api.js`.

### Stage 7 testing

- [x] Form validation
- [x] Adding books and saving changes
- [x] Updating reading status
- [x] Deleting books
- [x] Handling API errors
- [x] Disabling the submit button during saving
- [x] Checking data-testid attributes

## Stage 8: Routing and component styling

The application now uses React Router for navigation and CSS Modules for component styling.

### Routes

| Route | Description |
| --- | --- |
| `/` | Book list and add-book form |
| `/carti/:id` | Details of a selected book |
| `/despre` | About page |
| `*` | Not Found page (404) |

### Implemented features

- Added React Router and BrowserRouter.
- Created a shared Layout with navigation and theme switching.
- Added a book details page using useParams.
- Made book titles clickable using Link.
- Added fetchCarte(id) to retrieve individual books.
- Added loading and error handling.
- Added a Not Found page for unknown routes.
- Moved component styles into CSS Modules.
- Kept global styles in index.css.
- Preserved existing functionality and data-testid attributes.

### Stage 8 testing

- [x] Navigation between pages.
- [x] Opening a book details page.
- [x] Handling a nonexistent book ID.
- [x] Displaying the 404 page.
- [x] Light and dark theme.
- [x] npm run build successful.
- [x] npm run lint successful.

## Stage 9: own backend

json-server has been replaced by an Express 5 API in `backend/`. Data is kept in
memory and resets to the three sample books whenever the backend restarts.
Refreshing the frontend keeps changes while the same backend process is running.
Database persistence belongs to Stage 10 and is not implemented here.

Implemented features:

- REST routes organized in `backend/src/routes/carti.js`.
- Server-side validation of `title` (required, trimmed, maximum 100 characters),
  `format` (`fizica`, `digital`, `audiobook`) and boolean `read`.
- Default values: `format: "fizica"` and `read: false` on creation.
- Partial validation for PATCH and a whitelist that ignores fields such as `id`
  and `user_id` supplied by the client.
- Positive integer IDs, 400 for invalid IDs and 404 for missing books.
- `express.json()`, CORS, `/health`, unknown-route handling and centralized errors.
- `app.js` separated from `server.js` so importing the application does not open a port.
- API error messages displayed through `frontend/src/api.js`, with a generic
  fallback when the error response is not JSON.
- json-server dependency, the `api` script and `frontend/db.json` removed;
  both package lockfiles are included.
- Existing components, styles, routes, `tw.json` and `data-testid` attributes preserved.

### API routes

| Method | Route | Success | Error cases |
| --- | --- | --- | --- |
| GET | `/health` | 200, `{ "status": "ok" }` | |
| GET | `/carti` | 200, book array | |
| GET | `/carti/:id` | 200, book | 400 invalid ID; 404 missing book |
| POST | `/carti` | 201, created book | 400 invalid data |
| PATCH | `/carti/:id` | 200, updated book | 400 invalid ID/data; 404 missing book |
| DELETE | `/carti/:id` | 204, empty response | 400 invalid ID; 404 missing book |

Errors use `{ "error": "message" }`. Unknown routes return 404. Unexpected server
errors return 500 with a generic message.

### Manual API checks with curl

Run these commands in PowerShell with a freshly started backend. The first POST
creates ID 4; use the actual returned ID if books were already added.
JSON is piped into `curl.exe` to avoid Windows command-line quoting issues.

```powershell
curl.exe -s -w " => %{http_code}\n" http://localhost:3001/health
curl.exe -s -w " => %{http_code}\n" http://localhost:3001/carti
'{"title":"Din curl","format":"fizica"}' | curl.exe -s -w " => %{http_code}\n" -X POST http://localhost:3001/carti -H "Content-Type: application/json" --data-binary '@-'
curl.exe -s -w " => %{http_code}\n" http://localhost:3001/carti/4
'{"read":true}' | curl.exe -s -w " => %{http_code}\n" -X PATCH http://localhost:3001/carti/4 -H "Content-Type: application/json" --data-binary '@-'
'{"title":""}' | curl.exe -s -w " => %{http_code}\n" -X POST http://localhost:3001/carti -H "Content-Type: application/json" --data-binary '@-'
curl.exe -s -w " => %{http_code}\n" http://localhost:3001/carti/99999
curl.exe -s -w " => %{http_code}\n" -X DELETE http://localhost:3001/carti/4
curl.exe -s -w " => %{http_code}\n" http://localhost:3001/carti/4
curl.exe -s -D - -o NUL -H "Origin: http://localhost:5173" http://localhost:3001/health
```

Expected codes in order: 200, 200, 201, 200, 200, 400, 404, 204, 404,
then 200 with `Access-Control-Allow-Origin: http://localhost:5173`.

### Stage 9 verification

- [x] `npm ci` in both folders; `npm run dev` in `backend/`; `/health` returns 200.
- [x] 57 HTTP checks executed with `curl.exe`: all five REST operations, validation,
  defaults, field whitelist, malformed JSON, unknown routes, ID errors and CORS preflight.
- [x] `tw.json` sample accepted by the backend with the existing field names.
- [x] 10 Chrome browser scenarios against the production frontend at `localhost:5173`:
  form validation, adding, disabled submit while saving, reading status, unread count,
  reload, details, deletion, navigation, Not Found page and light/dark theme.
- [x] Two additional browser scenarios: actual API 400 text reaches the form and
  a non-JSON 503 response uses the generic HTTP status fallback.
- [x] Server error text displayed for a nonexistent book; no CORS errors.
- [x] Importing `app.js` opens no port; the centralized handler returns generic 500
  errors and preserves 400 messages; PORT/CORS overrides and reset on restart work.
- [x] README PowerShell curl commands verified (POST, PATCH, invalid POST and DELETE).
- [x] `npm run lint` and `VITE_API_URL=http://localhost:3001 npm run build` in `frontend/`.
- [x] No changes to existing UI components, CSS, `tw.json` or test IDs.
- [x] AI usage recorded in `ai-log/etapa-09.md`.
- [ ] S9-R7: publish the Stage 9 commits on GitHub (manual step reserved for the owner).

Pre-existing observations, left unchanged: npm audit reports four frontend
vulnerabilities (three moderate, one critical), and the browser requests a missing
`favicon.ico` (404). The intentional missing-book test also logs its expected API
404. No JavaScript exceptions or CORS errors occurred in the browser checks.

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: React components
- [x] Stage 5: State and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: Routing and component styling
- [x] Stage 9: own backend with Express (implemented and tested locally)
- [ ] Stage 9: publish commits on GitHub (owner)
- [ ] Stage 10: MariaDB and full CRUD
