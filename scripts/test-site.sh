#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -r README.md AGENTS.md STATUS.md docs problems templates flake.nix flake.lock scripts site "$tmp/"
cd "$tmp"
# Reset fixture registry regardless of live research contents.
find problems -mindepth 1 -maxdepth 1 -type d -exec rm -rf -- {} +
mkdir -p problems/ZET-0001 problems/ZET-0002
printf 'id\tstatus\ttitle\tnext_action\n' > problems/registry.tsv
if bash scripts/build-site.sh 2>/dev/null; then echo "Expected unregistered directories to be rejected" >&2; exit 1; fi
rmdir problems/ZET-0001 problems/ZET-0002
bash scripts/build-site.sh
grep -Fq 'No questions have been published yet' _site/index.html
mkdir -p problems/ZET-0001 problems/ZET-0002
printf 'ZET-0001\tpaused\tA & B < C\tINTERNAL_NEXT_SECRET\nZET-0002\tinbox\tINTERNAL_DRAFT_SECRET\tReview\n' >> problems/registry.tsv
for id in ZET-0001 ZET-0002; do
  printf 'INTERNAL_NOTES_SECRET\n' > "problems/$id/PROBLEM.md"
  printf 'INTERNAL_LOG_SECRET\n' > "problems/$id/LOG.md"
  cp templates/PROGRESS.tsv "problems/$id/PROGRESS.tsv"
done
printf 'intake\t1\nformalization\t0\ninvestigation\t0\nverification\t0\nconclusion\t0\n' > problems/ZET-0001/PROGRESS.tsv
printf '%s\n' '## Statement' 'A mathematical expression: $x^2+1$.' > problems/ZET-0001/PUBLIC.md
bash scripts/build-site.sh
grep -Fq 'A &amp; B &lt; C' _site/index.html
grep -Fq 'Parked' _site/index.html
grep -Fq 'Research milestones · 1/5 (20%)' _site/index.html
grep -Fq 'Research milestones · 1/5 (20%)' _site/problems/ZET-0001/index.html
printf 'invalid\t2\n' >> problems/ZET-0001/PROGRESS.tsv
if bash scripts/check.sh 2>/dev/null; then echo 'Expected invalid milestones to be rejected' >&2; exit 1; fi
sed -i '$d' problems/ZET-0001/PROGRESS.tsv
grep -Fq '<math ' _site/problems/ZET-0001/index.html
grep -Fq '../../style.css' _site/problems/ZET-0001/index.html
test ! -e _site/problems/ZET-0002
if grep -Rq 'INTERNAL_.*_SECRET' _site; then echo "Draft content leaked" >&2; exit 1; fi
rm problems/ZET-0001/PUBLIC.md
bash scripts/build-site.sh
test ! -e _site/problems/ZET-0001
grep -Fq 'No questions have been published yet' _site/index.html
echo 'Site fixture checks passed.'
