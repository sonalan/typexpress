# TypeScript Pets API

A small TypeScript Express example API for managing pets. This project demonstrates a minimal server structure with controllers, routes, middleware, and in-memory data.

## Project Structure

- `src/index.ts` — application entrypoint
- `src/controllers/pets.controllers.ts` — request handlers for pets
- `src/routes/pets.routes.ts` — Express routes for pets
- `src/middleware/pets.middleware.ts` — request validation middleware
- `src/data/pets.ts` — sample in-memory pet data

## Requirements

- Node.js (18+ recommended)
- npm or yarn

## Setup

1. Install dependencies:

```bash
npm install
```

2. Build (if using `tsc`) or run in development (e.g., `ts-node` / `nodemon`):

```bash
npm run build    # if a build script exists
npm start        # or your project's start script
```

## API Endpoints

- `GET /pets` — list all pets (implemented in `src/controllers/pets.controllers.ts`)
- `GET /pets/:id` — get a pet by id (validated by `src/middleware/pets.middleware.ts`)

Example using `curl`:

```bash
curl http://localhost:3000/pets
curl http://localhost:3000/pets/1
```

## Development notes

- Controllers are in `src/controllers/` and should remain thin — keep business logic in separate services if this grows.
- Middleware for validation lives in `src/middleware/`.

## Git Commit Guidelines

Follow conventional commit-like prefixes to keep history clear. Example prefixes:

- `feat:` — new features
- `fix:` — bug fixes
- `docs:` — documentation updates
- `chore:` — build or auxiliary changes

Example workflow and commits:

```bash
# create a feature branch
git checkout -b feat/add-pet-validation

# make changes, then stage and commit
git add src/middleware/pets.middleware.ts
git commit -m "feat(pets): add id validation middleware"

# update README and commit docs
git add README.md
git commit -m "docs: add project README with usage and git commit examples"

# push
git push --set-upstream origin feat/add-pet-validation
```

Recommended small commit messages for this repo:

- `docs: add README`
- `feat(pets): implement getPetById`
- `fix(pets): return 404 when id not found`

## Contributing

1. Fork or create a branch for your change.
2. Keep commits small and focused.
3. Use descriptive commit messages as shown above.

## Files to inspect

- [src/controllers/pets.controllers.ts](src/controllers/pets.controllers.ts)
- [src/routes/pets.routes.ts](src/routes/pets.routes.ts)
- [src/middleware/pets.middleware.ts](src/middleware/pets.middleware.ts)

---

If you want, I can also create a sample `.gitignore`, run the initial commit, or push this change to a remote. What would you like next?
