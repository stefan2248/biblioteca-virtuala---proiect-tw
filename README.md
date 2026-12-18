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

Sample books:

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

Requires Docker Desktop with Linux containers running.
On first use, copy `.env.example` to `.env` and set the passwords and a JWT secret of at least 32 characters.

```powershell
Copy-Item .env.example .env
docker compose up --build
```

If `.env` already exists, keep it and run only `docker compose up --build`.

Open [http://localhost:8080](http://localhost:8080). The API runs on port 3001.
Demo accounts: Stefan (`stefan@biblioteca.local`) and Denisa (`denisa@biblioteca.local`).
Password for both accounts: `parola123`.

Stop the application with `docker compose down`. Saved accounts and books are kept.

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

At this stage, the book list was served by json-server from `db.json`. The app fetches the books on load using `useEffect` and displays a loading message or an error message when necessary.

The mock API was replaced by Express in Stage 9. Use the current startup instructions above.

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

API requests are handled through `api.js`.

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

The mock API was replaced by an Express backend in `backend/`.

AI log: [ai-log-etapa9](ai-log/ai-log-etapa9).

### Implemented features

- Added GET, POST, PATCH and DELETE routes for books.
- Added server-side validation for titles, formats and reading status.
- Returned appropriate HTTP status codes and clear error messages.
- Configured CORS and centralized error handling.
- Connected the React application to the new API.
- Removed json-server and the mock database file.

### Stage 9 testing

- [x] Creating, reading, updating and deleting books.
- [x] Invalid input and nonexistent book IDs.
- [x] API error messages displayed in the interface.
- [x] Frontend build and lint successful.

## Stage 10: MariaDB and full CRUD

Books are stored in MariaDB, with relations to users and categories.

AI log: [ai-log-etapa10](ai-log/ai-log-etapa10).

### Implemented features

- Added the database schema and sample data.
- Used a connection pool and parameterized SQL queries.
- Added category selection and displayed category names.
- Reused the book form for adding and editing.
- Added editing and deletion from the details page.
- Kept saved data after application and database restarts.

### Stage 10 testing

- [x] Database tables and relations.
- [x] Adding, editing, toggling and deleting books.
- [x] Category selection and validation.
- [x] Data persistence after restart.
- [x] Frontend build and lint successful.

## Stage 11: authentication

Users can register and log in to manage their own book collections.

AI log: [ai-log-etapa11](ai-log/ai-log-etapa11).

### Implemented features

- Added registration, login and logout.
- Stored passwords as bcrypt hashes.
- Used JWT tokens for authenticated API requests.
- Protected the book routes and checked book ownership.
- Restored the session after refreshing the page.
- Redirected unauthenticated users to the login page.
- Stored local configuration in ignored `.env` files.

### Stage 11 testing

- [x] Registration, login and logout.
- [x] Invalid credentials and invalid or expired tokens.
- [x] Separate book collections for different users.
- [x] Session restoration and protected routes.
- [x] Frontend build and lint successful.

## Stage 12: Docker Compose

The complete application runs with Docker Compose.

AI log: [ai-log-etapa12](ai-log/ai-log-etapa12).

### Implemented features

- Added Dockerfiles for the frontend and backend.
- Configured frontend, backend and MariaDB services.
- Served the React production build with nginx on port 8080.
- Configured nginx to support React Router page refreshes.
- Used a Docker volume to preserve database data.
- Added environment configuration through `.env.example`.

### Stage 12 testing

- [x] Starting all services with Docker Compose.
- [x] Authentication and book management on port 8080.
- [x] Refreshing book detail pages.
- [x] Accounts and books preserved after stopping and restarting services.
- [x] Starting the application from a clean copy of the project.

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: React components
- [x] Stage 5: State and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: Routing and component styling
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation
