# Maintaining the GitHub overview

The existing Pages site in docs stays separate. The original profile is preserved in commit 225cd0f. The audit found no pinned repositories through GitHub GraphQL. The profile replaces remote header and badge generators with local SVGs and keeps the original project and education coverage. No resume, personal photo or direct contact fields were added.

Use Node 24, Python 3 and an authenticated GitHub CLI. From the repository root run these commands.

1. Edit scripts/catalog.mjs for projects, demos, technologies and source links. Edit scripts/build.mjs for career content, availability and section structure. Update scripts/art.mjs for the terminal status, graphics and animation.
2. Run `node scripts/sync.mjs` to refresh public data. Run `node scripts/build.mjs` to regenerate the README and assets offline.
3. Run `python3 scripts/check.py --links`. Review the diff before committing. For a rendered preview use `gh api markdown -F text=@README.md -f mode=gfm -f context=KARTHIKEYAN124/KARTHIKEYAN124` or the GitHub branch view.

## Data

The public GitHub REST API supplies owned repositories including forks, languages, published releases, authored issues and pull requests, and other-authored PRs reviewed. Recent activity dates are resource updates. Search pagination fails closed at the 1,000-result limit. The calendar reads the public GitHub contribution page for two years and displays 364 days. Its levels are ordinal and may include anonymized activity. The profile repository is excluded from recent pushes. An unchanged snapshot retains its previous timestamp. A profile push alone does not count as a new snapshot.

After merge the Profile workflow verifies generated output on pull requests, checks demos on Sundays and on manual runs, and refreshes daily or on manual dispatch from main. Only the refresh job has contents write access. It commits changed output as github-actions[bot] using a normal fast-forward push. Branch protection must permit that push. Failures leave the tracked snapshot available. Check the failed Actions step for rate limits, calendar markup changes, invalid links or branch protection. Never place tokens in generated files.

## Evidence and limits

Experience, education and benchmarks come from the supplied CV and brief. Project descriptions also use public repository documentation. Architecture diagrams summarize concepts. They do not model employer systems. The GitHub-native controls are links and disclosure elements. The existing external portfolio remains unchanged and has no dedicated live terminal or interactive graph route. The three demo destinations were reachable during review. AgentGuard's listed Railway deployment returned 404 and was omitted. LinkedIn returned 999 to automated requests and is retained as the owner-supplied profile URL. The weekly checker validates GitHub links against the snapshot and tests live portfolio and demo availability. GitHub clients may show static frames or cache older images. Native text and alt text preserve the main content.
