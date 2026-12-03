# Cloud Native 101

The lesson repository for [Cloud Native 101](https://www.bitovi.com/academy/cloud-native-101) from Bitovi Academy.

It holds a small web API, written in TypeScript with Express, and the Postgres database it uses. The API works, but it was written to run on one developer's machine. Over the course, you'll make it cloud native: a small, secure image, configuration and secrets supplied at run time, no state in the container, clean shutdowns, and a pipeline that tests, publishes, and releases every change.

## Getting started

Follow [Course Setup](https://www.bitovi.com/academy/cloud-native-101/setup): create your own repository from this template, and open it in a GitHub Codespace. The Codespace has Node.js, Docker, and the GitHub CLI ready to use.

Start the API and its database:

```shell
docker compose up --build
```

Then, in a second terminal:

```shell
curl http://localhost:3000/health
```

## Commands

- `npm run build` compiles `src/` to `dist/`
- `npm test` builds, then runs the unit tests
- `npm start` runs the compiled API

## Routes

- `GET /health` reports whether the API is up
- `POST /uploads` stores the request body, and responds with its ID
- `GET /uploads/:id` returns a stored upload
