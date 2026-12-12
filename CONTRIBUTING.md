# Contributing

## Versioning

- Each package (`stickmanui-css`, `stickmanui-rig`) is versioned on its own with SemVer. Before 1.0
  a MINOR bump is a new feature; a breaking rename of a class, token, data attribute or export is
  also MINOR but is marked **Breaking** in the changelog. Prefer keeping the old name as an alias
  for one MINOR release.
- `packages/<pkg>/CHANGELOG.md` has a `## X.Y.Z` heading per release, newest first, with bullets
  written for users: the class, token or export and what it now does.
- Bump with `npm version X.Y.Z --no-git-tag-version --workspace=<pkg>` so the lockfile stays in
  sync. The changelog and the version change go in one commit, `release: <pkg> X.Y.Z`, tagged
  `<pkg>@X.Y.Z` and pushed with `git push --follow-tags`.
- `npm test` and `npm run build` pass before a release.
