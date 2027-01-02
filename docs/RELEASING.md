# Releasing to npm

For maintainers. The [Publish workflow](../.github/workflows/publish.yml) publishes every package
whose version is not on npm yet, then tags each one (`stickmanui-css@0.3.0`).

1. In a pull request, bump the version and turn the `Unreleased` heading in its `CHANGELOG.md` into it:
   `npm version X.Y.Z --no-git-tag-version --workspace=stickmanui-css`. Merge it.
2. On GitHub, open **Actions > Publish > Run workflow** on `main`. Leave **Publish** off to see
   what would go out, or tick it to publish.
3. If a run stops halfway, re-run its failed jobs. Versions already on npm are skipped.

A package that is not on npm at all is skipped. Publish its first version by hand, then do the
first-time setup below for it.

## First-time setup

npm has to trust the workflow once per package. Do this when a release is ready: npm drops the
trust if nothing is published through it within 2 days.

1. In the repository's **Settings > Environments**, create `npm` and limit its deployment branches
   to `main`. Add yourself as a required reviewer if you want to approve each release.
2. With npm 11.17 or later, signed in as a maintainer, run this for each package:
   `npm trust github stickmanui-css --repo carsonhung/stickmanUI --file publish.yml --env npm --allow-publish`
3. Check that it was saved: `npm trust list stickmanui-css`
