# Public problem archive

Website: https://sguzman.github.io/zetesis/

GitHub Pages must use GitHub Actions as its source. The site is generated from the registry and owner-approved PUBLIC.md files; it is not an alternative research database.

## Publish a question

1. Register the problem normally. Do not add example or invented problems to the live registry.
2. Draft a public statement using templates/PUBLIC.md. The owner must approve its publication and the log must record that approval before creating problems/ZET-NNNN/PUBLIC.md.
3. Use Markdown with dollar-delimited LaTeX notation. Pandoc produces native MathML, requiring no CDN, npm or browser scripts. Use absolute URLs for links to research artifacts; the generator does not copy local assets.
4. Commit approved content. Pushes to main trigger deployment after validation. Removing PUBLIC.md removes the generated page at the next deployment.
5. Do not expose research logs, draft proofs or next-action fields through the generated site. Note that the repository itself is public; this is presentation filtering, not confidentiality.

Lifecycle status is drawn from registry.tsv. A concluded campaign is not necessarily a solved question. Do not claim a question is mathematically open without evidence.

## Local build

Run from the repository:

    nix develop
    bash scripts/test-site.sh
    bash scripts/build-site.sh

Open _site/index.html using a local static HTTP server if necessary. The site uses relative navigation paths and supports GitHub Pages project subpaths. All output is generated in _site and ignored by Git. CI installs Pandoc on Ubuntu; the existing Nix lock is retained for local builds.

The test script uses temporary fixtures, checks publication filtering, escaping, MathML and stale-page removal, and never adds fixture problems to the real registry.

## Progress and parked problems

Every registered problem has PROGRESS.tsv, a five-milestone ledger; each published card and page shows completed milestones out of five. Parked (registry status paused) means no active work and no obligation to resume. Public backlog summaries may be included when the owner requests public archive visibility, without publishing full draft material or claiming novelty. Record that authorization in LOG.md.
