# Stage 10 - AI Usage Log

## Tool used
Codex (OpenAI)

## Key requests
- Help with understanding the Stage 10 requirements and adapting them to Biblioteca Virtuala.
- Assistance with the MariaDB schema, Docker Compose and environment configuration.
- Help with the connection pool, parameterized CRUD queries and category JOIN.
- Guidance for category validation and foreign key error handling.
- Help with reusing CarteForm for adding and editing books.
- Assistance with category labels, detail actions and preserving existing styles/test IDs.
- Help with testing persistence, API responses and browser functionality.
- Assistance with updating the README and verification checklist.

## Verification
- Read and visually inspected all 24 pages of the stage guide.
- Ran frontend npm run lint and npm run build successfully.
- Passed 31 validation/startup checks without a database.
- Checked that .env files are ignored and the backend uses a non-root database account.
- Ran backend npm ci and npm start successfully with MariaDB 11.4.
- Passed 7 real database checks for tables, keys, types, deletion rules and the non-root account.
- Passed 99 HTTP checks with curl against MariaDB, including category JOINs,
  invalid foreign keys, SQL-looking titles and Unicode roundtrips.
- Passed 12 Chrome scenarios on the production frontend, including editing,
  cancelling, category removal, both deletion flows and earlier functionality.
- Confirmed identical data after restarting Node and recreating the DB container,
  through both API responses and browser reloads.
- Tested Docker volume reset on disposable test data and confirmed the seed rows returned.
- Inspected screenshots of the list, edit form and light/dark themes.
- Checked that normal use produced no CORS or JavaScript errors.

## Notes
AI assistance includes code generation, project edits and local checks.
Docker Desktop was installed and started by the project owner.
The two stage commits are prepared locally; GitHub publication remains a manual step for the project owner.
Earlier local changes to the Stage 9 AI log and README reference are preserved.
