# Passrator

Password generator built with Angular 22. Passwords are generated in the browser with `crypto.getRandomValues()`.

Everything builds and runs in Docker (Node 24); nothing needs to be installed locally.

## Docker images

- `Dockerfile`: production build served by nginx (default target), or `--target dist` for just the built files.
- `Dockerfile.test`: unit tests (Vitest + jsdom), run with `--target test`.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) runs the tests on every push to `master` and on pull requests.
Pushing a version tag (for example `1.7.0`) that matches `version` in `package.json` deploys to Firebase Hosting.
