# Finals_Q2 Frontend

This project is the frontend-only solution for Q2. It connects to the backend in `D:\Admin\Documents\Programs\FinalsActivity\Q1` and implements the required React Todo application plus the frontend bonus challenges.

## Run

1. Start the backend from Q1 so the API is available at `http://localhost:5004`.
2. Install dependencies:

```powershell
npm install
```

3. Start the frontend:

```powershell
npm run dev
```

If needed, override the backend URL with `VITE_API_BASE_URL`.

## Architecture

- React + Vite + TypeScript for the UI shell
- React Router with `/` and `/about` routes plus a 404 page
- `ThemeContext` for global visual theming across all surfaces
- `TodoContext` for backend-backed CRUD, verification, loading, and bonus-rule state
- `useTodos` custom hook for consuming immutable todo operations
- `react-hook-form` in `AddTodoForm` and `EditTodoModal`

## Technical Debt Fixes

- Delete logic uses `filter(todo => todo.id !== id)` instead of comparing against `title`.
- Update logic uses `map()` for immutable replacement instead of the broken `filter()` pattern.
- Todo rendering uses `todo.id` as the React `key`, never the array index.

## Frontend Bonus Coverage

- Focus-Flow capacity: add button disables at 5 active tasks and shows a warning.
- FIFO completion: non-oldest incomplete tasks show a lock warning and cannot be toggled complete from the UI.
- Shadow archive: completed tasks show a 15-second countdown and the frontend refreshes when archive time is reached.
- Blockchain validation: the UI calls `GET /api/todos/verify` and shows a prominent `REDACTED / TAMPERED` alert if verification fails.
