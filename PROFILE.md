# Profile repository guide

[GitHub profile](README.md) · [Portfolio](https://karthikeyan124.github.io/KARTHIKEYAN124/) · [Workflow runs](https://github.com/KARTHIKEYAN124/KARTHIKEYAN124/actions/workflows/profile.yml)

## Where to make changes

| File | Purpose |
| --- | --- |
| [README.md](README.md) | Edit the profile, availability, project cards and experience directly. |
| [docs/](docs/) | Source for the separate GitHub Pages portfolio. |
| [scripts/art.mjs](scripts/art.mjs) | Layout and colors for light and dark SVGs. |
| [scripts/catalog.mjs](scripts/catalog.mjs) | Project data used by the artwork generator. |
| [snapshot.json](snapshot.json) | Public GitHub activity collected by the refresh job. |

## Check a change locally

Use Node.js 24 and Python 3 from the repository root. The offline checks use the committed snapshot and require no credentials.

```sh
node scripts/build.mjs
python3 scripts/check.py
git diff --stat
```

The build regenerates artwork and leaves the README untouched. The checker verifies internal navigation, referenced images, SVG safety and repository links. Preview the README on GitHub in both themes and expand each project before merging a layout change.

Run `python3 scripts/check.py --links` to check external portfolio and demo availability. LinkedIn is excluded from automated requests.

## Refresh public data

The [Profile workflow](.github/workflows/profile.yml) checks pull requests and runs daily at 05:27 UTC. It verifies reproducible output before refreshing data on main. Scheduled Sunday runs also check external links.

To refresh manually, run the workflow on main or use an authenticated GitHub CLI locally.

```sh
node scripts/sync.mjs
node scripts/build.mjs
python3 scripts/check.py
git diff --stat
```

If verification fails, inspect the first failing step. Rebuild stale artwork locally, check broken links against their destinations, and review GitHub API limits if data collection fails. Keep credentials out of the snapshot and generated files.
