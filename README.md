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
```bash
cd frontend
npm install
npm run dev
```
Then open the address printed in the terminal (http://localhost:5173).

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

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: React components
- [x] Stage 5: State and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: Routing and component styling