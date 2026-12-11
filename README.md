# @caredesk/react-native

React Native in-app help for Caredesk.

## Status

Pre-release. The package is not usable yet. The version on npm is a name reservation only, and in-app help arrives in milestone M2. Do not depend on it.

This package will build on `@caredesk/sdk`. That package has no usable release yet, so this one does not depend on it for now.

## Install

```sh
npm install @caredesk/react-native
```

## Requirements

- Node.js 22.14 or later for development.
- Peer dependencies: `react` 19 and `react-native` 0.89 or later (before 1.0).

## Development

```sh
npm ci
npm run format:check
npm run typecheck
npm test
npm run build
```

Add a Changeset (`npm run changeset`) to pull requests that change public behavior. The release procedure is in [`docs/RELEASING.md`](docs/RELEASING.md).

## Security

See [`SECURITY.md`](SECURITY.md).
