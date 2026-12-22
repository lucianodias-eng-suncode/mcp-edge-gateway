# Contributing

Thank you for looking at this project. It is small on purpose, so changes are reviewed against the existing tests and the limits written in the README.

## Run the tests locally

Requires Node 22 or newer. No API keys or cloud account are needed.

```bash
npm ci
npm test                      # node --test
scripts/smoke.sh              # end-to-end check against a local server
npx wrangler deploy --dry-run # packaging check, nothing is deployed
```

CI runs these steps on Linux, macOS and Windows with Node 22 and 26.

## Commits

- One logical change per commit, in English.
- A short imperative subject, no prefixes, as in the history (for example "Add contact address to README").
- Never commit secrets, personal data or generated binaries other than the documented ones.

## Pull requests

- Target `main`. CI must be green on all operating systems.
- Behaviour changes come with a test; a changed limit comes with a README change.
- No new runtime dependency without a reason stated in the PR.
- Security issues: do not open a PR or an issue; follow [SECURITY.md](SECURITY.md).
- The maintainer merges with a signed commit, so contributors do not need to sign theirs.

## Conduct

By taking part you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
