# Changesets

Every pull request that changes the public behavior or API of `@caredesk/react-native` must include a Changeset.

Run:

```bash
npm run changeset
```

Select `@caredesk/react-native`, choose the semantic version impact, and describe the change as a consumer would read it. Documentation-only, test-only and CI-only changes do not need a Changeset.
