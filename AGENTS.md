# Agent instructions

## The project

A web API written in TypeScript with Express. It stores data in Postgres.
Both run with Docker Compose, using `compose.yaml`. Configuration comes from
environment variables, and the database password from `secrets/`.

## Running it

- Start the stack: `docker compose up --build --wait`
- Run the database migrations: `docker compose run --rm api node dist/migrate.js`
- Check it's running: `curl http://localhost:3000/health`
- Run the tests: `npm test`
- Stop the stack: `docker compose down`

## How changes are made

- Never commit to `main`. Create a branch, commit to it, push it, and open a
  pull request with `gh pr create --fill`.
- After opening a pull request, wait for its checks with `gh pr checks --watch`.
  If one fails, read its logs with `gh run view --log-failed`, fix the
  problem, and push again.
- Never merge a pull request, create a release, approve a deployment, or run
  anything against the production stack in `deploy/`. A person does these.
- Never read or change `secrets/`, `deploy/secrets/`, or `.env`.
- Never weaken a check to make it pass: don't delete or skip tests, and don't
  remove or loosen CI jobs. If you think a check is wrong, stop and explain why.
