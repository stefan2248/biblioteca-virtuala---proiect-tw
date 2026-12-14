# Stage 12 - AI Usage Log

## Tool used
Codex (OpenAI)

## Key requests
- Help with Dockerfiles, multi-stage frontend build and nginx routing.
- Assistance with the complete three-service Compose configuration.
- Guidance for required secrets, internal DB networking and Vite build arguments.
- Help with database retries, persistence and clean-start verification.
- Assistance with README documentation and the required checklist.

## Verification
- Read and visually inspected all 10 guide pages.
- Built and started all three services with Docker Compose.
- Passed 12 authenticated CRUD and 12 authentication browser scenarios on port 8080.
- Checked the non-root backend, missing/short secrets, private DB port and nginx asset cache.
- Confirmed database retries recover after delayed startup.
- Confirmed account/book persistence and detail refresh after Compose down/up.
- The final clean-clone verification is pending and is not marked complete.

## Notes
AI assistance included code generation, project edits and automated checks.
Docker's credential helper needed its installed directory added to the current process PATH.
Existing database data was preserved. GitHub publication is handled by the project owner.
