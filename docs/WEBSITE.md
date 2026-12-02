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

## Archive navigation

Assign every published problem one primary discipline in `site/disciplines.tsv` (ID and discipline, tab separated). The generator groups the archive into eight broad fields and labels problem pages with their primary discipline. These groupings are editorial aids, not a mathematical classification theorem. Cross-disciplinary topics may fit more than one category. A small dependency-free JavaScript file enables title/ID search, discipline and lifecycle status filters; all cards and links remain accessible without JavaScript.

The build rejects missing, invalid or duplicate discipline mappings for published problems. Run `bash scripts/test-site.sh`, `node scripts/test-filter.js` (Node is used only for tests, no npm), `bash scripts/build-site.sh`, and `bash scripts/check-publication.sh`. The last check inspects every generated page, its index link, shared disclosure and actual milestone data.

## Editorial publication

Publication of a provisional question is not publication of a solved result. On 2026-12-02 the owner approved public presentation of all 64 registered questions with minimal editing and no research execution. The original draft files remain historical snapshots; approved `PUBLIC.md` files are canonical for the website. An explicit AI-assistance and evidence disclaimer appears on every page. Specific original source notes, preliminary caveats and counterexamples remain in the problem directories. Publication never advances research progress.
