<h1 align="center">Express Typescript Service Skeleton</h1>

<p align="center">
  Skeleton for new typescript services based on express
</p>

<p align="center">
    <a href="https://github.com/AlbertHernandez/express-typescript-service-skeleton/actions/workflows/nodejs.yml?branch=main"><img src="https://github.com/AlbertHernandez/express-typescript-service-skeleton/actions/workflows/nodejs.yml/badge.svg?branch=main" alt="nodejs"/></a>
</p>

## Table of Contents

- [Installing](#installing)
- [Building](#building)
- [Testing](#testing)
- [Linting](#linting)
- [Contributing](#contributing)

## Installing

```bash
nvm install 18.0.0
nvm use
npm install npm@8.3.0 -g
npm install
```

## Building

```bash
npm run build
```

## Testing

### Jest with Testing Library

```bash
npm run test
```

## Linting

Run the linter

```bash
npm run lint
```

Fix lint issues automatically

```bash
npm run lint:fix
```

## Supervisor code registration flow

- Configure the allowed supervisor codes through the `SUPERVISOR_CODES` environment variable (comma separated). Example: `SUPERVISOR_CODES=123456,654321`.
- Verify a code before starting the registration wizard by calling `POST /users/verify-code` with `{ "code": "123456" }`.
- A successful verification returns HTTP `200` plus a descriptive message so the frontend can navigate to the rest of the registration form. Invalid or missing codes return the corresponding `4xx` error.
