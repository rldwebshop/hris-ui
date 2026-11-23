# @rldwebshop/ui

Shared **React UI primitives and design tokens** for the HRIS web console
(`Button`, `Card`, `Table`, `Modal`, `Tabs`, `Toast`, `Badge`, `Pagination`,
`Skeleton`, `Field`, plus the `cx` helper and design-token CSS).

This is a standalone repository; it is published to **GitHub Packages** as
`@rldwebshop/ui`.

## Consume

```bash
export NODE_AUTH_TOKEN=$(gh auth token)   # requires read:packages
npm install @rldwebshop/ui
```

```ts
import { Button, Card, cx } from '@rldwebshop/ui';
```

The package ships **TypeScript sources** (`files: ["src"]`), so the consumer must
compile it. The Next.js app does this with `transpilePackages: ['@rldwebshop/ui']`.

## Peer requirements

`react` and `react-dom` `^18.3.1` (declared as peer dependencies — the consumer
supplies them).

## Develop

```bash
npm install
npm run typecheck
```

## Release

1. Bump `version` in `package.json`.
2. Commit and push a matching tag: `git tag v0.1.1 && git push origin v0.1.1`.
3. The `Publish` workflow publishes the package.

GitHub Packages rejects republishing an existing version, so always bump first.
