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

Requires Docker Desktop running Linux containers. Node.js is included in the images.
From the repository root, on first use:

```powershell
Copy-Item .env.example .env
```

Change the example passwords and generate a random JWT secret of at least 32 characters.
Reuse an existing local `.env` instead of overwriting it. Then start the whole application:

```powershell
docker compose up --build
```

App: http://localhost:8080 · API: http://localhost:3001
Demo login: `ana@biblioteca.local` or `bogdan@biblioteca.local`, password `parola123`.
The original local collection, including books added during development, belongs to Ana.

```powershell
docker compose up -d       # start in the background without rebuilding
docker compose ps         # inspect all three services
docker compose down       # stop, keeping all data
```

`docker compose down -v` deletes this project's database volume and restores seed data
on the next start. Use it only when the stored data can be discarded. The database port
is internal to Compose. The API's DB_HOST is `db`; the browser uses `localhost:3001`.
For local npm development, expose the database port again as described in Stage 10.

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

Historical stage: the in-memory behavior below describes Stage 9. Since Stage 10,
books are stored in MariaDB and survive backend and container restarts.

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

### Stage 9 checklist

S9-R1 through S9-R6 were verified locally. S9-R7 remains pending: the owner
will publish the commits. The links below are pinned to local implementation
commit `4cd5ee7a73ad8e27bb1842549de233835019ff0c` and become available on GitHub only after it is pushed.
No push was performed by Codex.

| ID | Requirement | Where (permalink after manual push) | How to check |
| --- | --- | --- | --- |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [package.json](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/backend/package.json#L1-L15); [server.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/backend/src/server.js#L1-L7) | Verified: `npm ci`, `npm run dev`, then GET `/health` returns 200. |
| S9-R2 | All five REST routes return the correct codes | [routes/carti.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/backend/src/routes/carti.js#L30-L73) | Verified with curl: GET 200, POST 201, GET by ID 200, PATCH 200, DELETE 204, then GET 404. See the commands above. |
| S9-R3 | Invalid data returns 400 with a clear message | [validation.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/backend/src/validation.js#L1-L49) | Verified empty/missing/long titles, invalid formats, non-boolean read, malformed JSON and invalid IDs; errors contain `error`. |
| S9-R4 | React works with json-server removed | [frontend/package.json](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/frontend/package.json#L1-L28); [api.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/frontend/src/api.js#L5-L17) | Verified add, toggle, delete and reload in Chrome against Express; no `api` script, json-server dependency or db.json remains. |
| S9-R5 | No CORS errors in the browser console | [app.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/backend/src/app.js#L7-L9) | Verified on `http://localhost:5173`, with curl CORS preflight and browser checks; no CORS errors. |
| S9-R6 | README Stage 9 section and AI log completed | [README.md](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/README.md#L179-L262); [AI log](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/4cd5ee7a73ad8e27bb1842549de233835019ff0c/ai-log/etapa-09.md#L1-L61) | Read the Stage 9 documentation and actual verification notes. |
| S9-R7 | Stage 9 commit pushed to GitHub | [Implementation commit, pending publication](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/commit/4cd5ee7a73ad8e27bb1842549de233835019ff0c) | Pending: the owner publishes the local commits with `git push`. |

Pre-existing observations, left unchanged: npm audit reports four frontend
vulnerabilities (three moderate, one critical), and the browser requests a missing
`favicon.ico` (404). The intentional missing-book test also logs its expected API
404. No JavaScript exceptions or CORS errors occurred in the browser checks.

## Stage 10: MariaDB and full CRUD

MariaDB 11.4 runs in Docker. Data is stored in `users`, `categorii` and `carti`,
with primary keys, foreign keys, an ENUM matching the existing book formats and a
BOOLEAN reading status. The existing fields `title`, `read` and `format` are preserved.
The relation is stored as `categorie_id`; categories are `fictiune`, `stiinta` and `biografie`.

The schema seeds the three original books and `Baltagul` without a category, plus
one demo user. User deletion cascades to books; category deletion sets the relation
to NULL. Authentication is not implemented in this stage.

Implemented features:

- A named Docker volume stores MariaDB data between restarts.
- mysql2 provides a reusable connection pool; dotenv loads backend configuration.
- The backend checks `SELECT 1` before listening and exits clearly if the DB is unavailable.
- All client values use SQL placeholders; dynamic PATCH column names come only from validation.
- A LEFT JOIN returns `categorie_nume` for lists, details and POST/PATCH responses.
- `read` is converted from MariaDB's 0/1 into a JSON boolean.
- Queries use demo user ID 1; incoming `id` and `user_id` cannot change ownership.
- The list is ordered by unread books first, then creation date and ID descending.
- `GET /categorii` supplies the category select; null means no category.
- Nonexistent category foreign keys produce 400 and `Categoria nu exista`.
- Empty PATCH updates return 400 and `Nimic de actualizat`.
- The same `CarteForm` is used for adding and editing; its original title/format
  fields and test IDs are preserved. New IDs are `form-categorie_id` and `form-read`.
- Book cards display the category beside the format badge.
- The details page shows category and creation time, edits through PATCH, supports
  cancellation and deletes after confirmation before returning to the list.
- Detail action IDs are `detail-edit` and `detail-delete`.
- `tw.json` preserves the existing field names and adds the category sample and route.

### Stage 10 API checks

Use the PowerShell JSON-pipe syntax from Stage 9. Categories and a JOIN response:

```powershell
curl.exe -s http://localhost:3001/categorii
'{"title":"Test Etapa 10","format":"fizica","categorie_id":1}' | curl.exe -s -w " => %{http_code}\n" -X POST http://localhost:3001/carti -H "Content-Type: application/json" --data-binary '@-'
```

The new book response must have a numeric `categorie_id`, `categorie_nume: "fictiune"`,
boolean `read`, and `created_at`. Use its returned ID for GET/PATCH/DELETE checks;
MariaDB may consume IDs even when an insert fails validation of a foreign key.

```powershell
'{"title":"Categorie invalida","categorie_id":99999}' | curl.exe -s -w " => %{http_code}\n" -X POST http://localhost:3001/carti -H "Content-Type: application/json" --data-binary '@-'
curl.exe -s -w " => %{http_code}\n" 'http://localhost:3001/carti/1%20OR%201=1'
```

Both must return 400. SQL-looking titles containing quotes, semicolons and
`DROP TABLE` must be returned intact as data, and the books table must remain available.

For persistence, add a temporary book, restart Node, and GET the same ID. Then
run `docker compose down` and `docker compose up -d` and GET it again. Delete the
temporary book after checking. For a reset check, use only disposable test data:
`docker compose down -v` and `docker compose up -d` must restore the four seed books.

### Stage 10 verification

- [x] Frontend lint and production build pass with the existing UI styles preserved.
- [x] 31 validation/startup checks pass without requiring a database.
- [x] Local `.env` files are ignored; backend configuration uses a dedicated non-root user.
- [x] 7 live database checks: three tables, primary/foreign keys, CASCADE/SET NULL
  behavior, ENUM/BOOLEAN types, dedicated account and the expected seed data.
- [x] 99 HTTP checks using curl against MariaDB: CRUD, JOIN category names, all formats,
  null/invalid/missing categories, validation, whitelist, SQL-looking titles, Unicode and CORS.
- [x] 12 Chrome scenarios against the production frontend: add, edit, cancel, toggle,
  remove category, delete with confirmation, list delete, reload, counters, navigation,
  details, Not Found and light/dark theme.
- [x] Book data remained identical after restarting Node and recreating the container;
  verified through both API responses and browser reloads.
- [x] `docker compose down -v` / `up -d` removed the disposable test book and restored
  seed IDs 1-4 and all three categories. The API reconnected without a restart.
- [x] Backend `npm ci` and `npm start` pass with a healthy MariaDB container.
- [x] Screenshots of category labels, editing and both themes inspected; no CORS or
  JavaScript errors during normal use. The pre-existing favicon 404 remains unchanged.
- [ ] S10-R9: publish the Stage 10 commits on GitHub (manual step reserved for the owner).

Docker Desktop was installed and started by the project owner. S10-R1 through
S10-R8 are verified locally; S10-R9 is intentionally pending manual publication.
AI assistance is recorded in [ai-log/etapa-10.md](ai-log/etapa-10.md).
The test database was initialized specifically for this stage; the reset was run
only after confirming it contained seed rows and the disposable test book.

### Stage 10 checklist

S10-R1 through S10-R8 are verified locally. S10-R9 remains pending manual
publication by the owner. The references below are pinned to implementation commit
`2d55ae3b76d220dd380aa992e0d9010b22fe82bc` and become available on GitHub only after it is pushed.

| ID | Requirement | Where (permalink after manual push) | How to check |
| --- | --- | --- | --- |
| S10-R1 | Three tables with primary and foreign keys | [schema.sql](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/database/schema.sql#L1-L51) | Verified SHOW TABLES, column types and foreign keys; temporary-row tests confirmed CASCADE and SET NULL behavior. |
| S10-R2 | Data survives backend and container restarts | [Docker volume](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/docker-compose.yml#L17-L26) | Verified the same book and category through API and browser after Node restart and compose down/up. |
| S10-R3 | The list shows category names from a JOIN | [LEFT JOIN](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/backend/src/routes/carti.js#L8-L14); [category label](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/frontend/src/components/CarteCard.jsx#L1-L72) | GET /categorii and /carti; names match, and books without a category remain present. |
| S10-R4 | Add, edit, toggle and delete from the UI | [detail page](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/frontend/src/pages/CarteDetaliuPage.jsx#L1-L151); [reusable form](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/frontend/src/components/CarteForm.jsx#L1-L156) | Verified 12 Chrome scenarios, including edit prefill, cancel, save, category removal, both delete flows and reload. |
| S10-R5 | Client values never become SQL commands | [queries](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/backend/src/routes/carti.js#L1-L110); [validation whitelist](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/backend/src/validation.js#L1-L59) | Verified SQL-looking titles and Unicode roundtrips; encoded `1 OR 1=1` ID returns 400. Values use placeholders; PATCH columns come only from validated fields. |
| S10-R6 | .env is ignored and the DB account is not root | [.gitignore](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/.gitignore#L1-L3); [backend config example](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/backend/.env.example#L1-L8); [pool](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/backend/src/db.js#L1-L13) | git check-ignore passes; no .env is tracked. CURRENT_USER() confirms the dedicated biblioteca account. |
| S10-R7 | Compose starts the DB and volume deletion resets it | [docker-compose.yml](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/docker-compose.yml#L1-L26); [seed data](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/database/schema.sql#L41-L51) | Verified up -d reaches healthy; down -v/up -d restores seed IDs 1-4 and all categories. |
| S10-R8 | README Stage 10 and AI log completed | [Stage 10 README](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/README.md#L315-L398); [AI log](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/2d55ae3b76d220dd380aa992e0d9010b22fe82bc/ai-log/etapa-10.md#L1-L37) | Read the implementation notes, actual verification results and startup instructions. |
| S10-R9 | Stage 10 commit pushed to GitHub | [Implementation commit, pending publication](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/commit/2d55ae3b76d220dd380aa992e0d9010b22fe82bc) | Pending: the owner publishes the local commits. No push was performed by Codex. |

## Stage 11: authentication

Registration, login and logout use bcrypt password hashes (cost 10) and JWT tokens
with a default two-hour lifetime. `/carti` requires `Authorization: Bearer <token>`;
every book query uses `req.user.id`. Another user's book returns 404 for GET,
PATCH and DELETE. Incoming `user_id` is ignored.

| Demo account | Email | Password |
| --- | --- | --- |
| Ana Demo | ana@biblioteca.local | parola123 |
| Bogdan Demo | bogdan@biblioteca.local | parola123 |

A fresh database gives Ana three books and Bogdan two different books. Existing
local books and their changes were preserved when updating the demo accounts.
Registration creates an empty personal library. Categories remain shared.

`backend/.env` requires a random `JWT_SECRET` of at least 32 characters and
`JWT_EXPIRES_IN=2h`. The value in `.env.example` is public and intended for tests.
Generate the local secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
The server refuses a missing or short secret. Local secrets are ignored by Git.

`AuthProvider` restores the session through `/auth/me`; private routes redirect
to `/login` and retain the requested page. Logout or a protected-route 401 clears
the session. Tokens are stored in localStorage for this coursework, as in the guide.
Existing book components, test IDs, colors and the theme switch are preserved.

Verified locally: 45 API/security checks, 12 authentication browser scenarios,
12 authenticated CRUD scenarios, frontend lint and production build. Checks cover
bcrypt storage, matching wrong-login errors, token expiry/signatures, owner isolation,
registration, reload, logout, automatic logout and return to the requested page.
AI log: [ai-log/etapa-11.md](ai-log/etapa-11.md).
GitHub publication remains a manual step for the owner.

### Stage 11 checklist

S11-R1 through S11-R8 are verified locally. Links are pinned to the local implementation
commit and become available after manual publication. S11-R9 remains pending.

| ID | Requirement | Where (permalink after push) | How to check |
| --- | --- | --- | --- |
| S11-R1 | Register stores only bcrypt hashes | [backend/src/routes/auth.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/routes/auth.js#L1-L82) | Verified hash prefix, cost, salt, comparison and public response fields. |
| S11-R2 | Wrong login returns the same 401 message | [backend/src/routes/auth.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/routes/auth.js#L1-L82) | Wrong password and unknown email return identical errors. |
| S11-R3 | Protected routes reject missing/invalid tokens | [backend/src/middleware/auth.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/middleware/auth.js#L1-L18) | Verified missing, malformed, forged and expired tokens. |
| S11-R4 | Two users see separate lists | [backend/src/routes/carti.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/routes/carti.js#L1-L110) | Verified demo and newly registered accounts. |
| S11-R5 | Other owners receive 404 for GET/PATCH/DELETE | [backend/src/routes/carti.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/routes/carti.js#L1-L110) | All three operations verified with a second token. |
| S11-R6 | Owner comes only from req.user.id | [backend/src/routes/carti.js](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/backend/src/routes/carti.js#L1-L110) | No DEMO_USER_ID or body/query owner is used. |
| S11-R7 | Reload retains session; logout closes it | [frontend/src/auth/AuthContext.jsx](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/frontend/src/auth/AuthContext.jsx#L1-L50) | Verified reload, logout, automatic logout and private deep links. |
| S11-R8 | README and AI log completed | [ai-log/etapa-11.md](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/16bab402be42c6befed3d8c7b178c882559a2158/ai-log/etapa-11.md#L1-L25) | Read Stage 11 and the actual verification notes. |
| S11-R9 | Stage 11 commit published | [local implementation commit](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/commit/16bab402be42c6befed3d8c7b178c882559a2158) | Pending manual publication by the owner. |

## Stage 12: Docker Compose

The complete app starts with `docker compose up --build`: MariaDB 11.4 stores the data,
Node 22 runs the API, and nginx serves the React production build on port 8080.
The frontend image uses two build stages and contains no Node runtime. The backend
runs as the non-root `node` user and waits for a healthy DB, retrying connectivity
up to ten times at three-second intervals. nginx uses `try_files` for React Router.

VITE_API_URL is a build argument containing the browser-visible API address.
CORS_ORIGIN follows FRONTEND_PORT. DB_HOST is `db`, and port 3306 is not published.
Required secrets use Compose variable checks; `.dockerignore` excludes local .env files.
Both package-lock.json files are tracked and used by npm ci in the image builds.

Verified: 12 authenticated CRUD scenarios and 12 authentication scenarios on nginx,
non-root backend, nginx configuration, no Node in the final frontend image, required
secrets, build output, CORS, deep-link refresh, immutable asset caching, delayed DB
connection recovery and account/book persistence through Compose down/up.
The existing volume and all user books were preserved. No application UI code was
changed in Stage 12. The earlier frontend dependency audit findings remain unchanged.

- [x] S12-R1: local clean clone of the implementation commit started with only the
  unchanged .env.example and Compose up --build; no host node_modules or backend .env.
  Both demo logins, 24 browser scenarios and persistence after down/up passed.
- [x] S12-R2 through S12-R6: local Docker/runtime checks passed.
- [x] S12-R7: README and [AI log](ai-log/etapa-12.md) completed.
- [ ] S12-R8: GitHub publication, handled manually by the owner.

### Stage 12 checklist

S12-R1 through S12-R7 are verified locally. Links are pinned to the implementation
commit and become available after manual publication. S12-R8 remains pending.

| ID | Requirement | Where (permalink after push) | How to check |
| --- | --- | --- | --- |
| S12-R1 | Clean source starts all three services | [docker-compose.yml](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/docker-compose.yml#L1-L54) | Verified a clean local clone, unchanged example .env and up --build. No local Node or .env files were copied. |
| S12-R2 | App on 8080 and authentication works | [frontend/Dockerfile](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/frontend/Dockerfile#L1-L13); [backend/Dockerfile](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/backend/Dockerfile#L1-L9) | Verified login/register and 24 browser scenarios, both on existing data and a fresh volume. |
| S12-R3 | Detail refresh is not a server 404 | [frontend/nginx.conf](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/frontend/nginx.conf#L1-L16) | GET and browser reload on /carti/1 and a newly created detail page succeed. |
| S12-R4 | Accounts and books survive down/up | [docker-compose.yml](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/docker-compose.yml#L1-L54) | Verified identical book data and successful login after recreation, on both volumes. |
| S12-R5 | .env.example tracked; real .env excluded | [.env.example](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/.env.example#L1-L10); [.gitignore](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/.gitignore#L1-L3) | Git ignore and image checks passed; missing secrets are rejected. |
| S12-R6 | Both package lockfiles are tracked | [backend/package-lock.json](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/backend/package-lock.json#L1-L1150); [frontend/package-lock.json](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/frontend/package-lock.json#L1-L2535) | Both npm ci image build steps passed in the clean clone. |
| S12-R7 | README and AI log completed | [ai-log/etapa-12.md](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/blob/003b01fe0be27220ccfe1d2449cdaac72e23f8df/ai-log/etapa-12.md#L1-L25) | Read Stage 12; this checklist records the subsequent successful clean-clone check. |
| S12-R8 | Stage 12 published | [local implementation commit](https://github.com/stefan2248/biblioteca-virtuala---proiect-tw/commit/003b01fe0be27220ccfe1d2449cdaac72e23f8df) | Pending manual publication by the owner. |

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
- [x] Stage 10: MariaDB and full CRUD (implemented and tested locally)
- [ ] Stage 10: publish commits on GitHub (owner)
- [x] Stage 11: authentication with JWT (implemented and tested locally)
- [ ] Stage 11: publish commits on GitHub (owner)
- [x] Stage 12: Docker Compose (implemented and tested locally)
- [ ] Stage 12: publish commits on GitHub (owner)
- [ ] Stage 13: final presentation
