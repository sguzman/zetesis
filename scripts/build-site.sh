#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash scripts/check.sh
command -v pandoc >/dev/null || { echo "Pandoc required" >&2; exit 1; }
out=_site
rm -rf -- "$out"
mkdir -p "$out/problems"
cp site/style.css site/filter.js "$out/"
touch "$out/.nojekyll"
escape_html() { sed -e 's/\&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g' -e 's/"/\&quot;/g'; }
header() {
  local title="$1" prefix="$2"
  cat <<EOF
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>$title · Zetesis</title><meta name="description" content="A personal archive of formalizable research questions and investigations."><link rel="stylesheet" href="$prefix/style.css"></head>
<body><header class="masthead"><a class="wordmark" href="$prefix/">ZETESIS<span> / </span>Research notebook</a><nav aria-label="Main"><a href="$prefix/#problems">Problems</a><a href="$prefix/#about">About</a><a href="https://github.com/sguzman/zetesis">Source ↗</a></nav></header><main id="main">
EOF
}
footer() {
  cat <<'EOF'
</main><footer>ΖΗΤΗΣΙΣ · Inquiry for its own sake. <a href="https://github.com/sguzman/zetesis">View research repository</a></footer></body></html>
EOF
}
published=0
investigating=0
concluded=0
cards=$(mktemp -d)
trap 'rm -rf "$cards"' EXIT
disciplines=(
  "Algebra and mathematical foundations"
  "Analysis, geometry and topology"
  "Dynamics and operator theory"
  "Logic, type theory and computation"
  "Computer science and engineering"
  "Finance and economics"
  "Game theory and social models"
  "Mathematical science and biology"
)
[[ -f site/disciplines.tsv ]] || { echo "Missing discipline index" >&2; exit 1; }
awk -F '\t' 'NR==1 { if ($0!="id\tdiscipline") exit 1; next } NF!=2 || seen[$1]++ { exit 1 }' site/disciplines.tsv || { echo "Invalid discipline index" >&2; exit 1; }
while IFS=$'\t' read -r id status title next_action || [[ -n "$id" ]]; do
  [[ "$id" == id ]] && continue
  public="problems/$id/PUBLIC.md"
  [[ -f "$public" ]] || continue
  [[ -s "$public" && ! -L "$public" ]] || { echo "Invalid public statement: $public" >&2; exit 1; }
  discipline=$(awk -F '\t' -v id="$id" '$1==id { print $2 }' site/disciplines.tsv)
  valid_discipline=false
  for group in "${disciplines[@]}"; do
    if [[ "$discipline" == "$group" ]]; then valid_discipline=true; break; fi
  done
  "$valid_discipline" || { echo "Missing or invalid discipline for $id" >&2; exit 1; }
  published=$((published+1))
  case "$status" in
    inbox|formalizing) label="In formulation" ;;
    exploring|proving) label="Under investigation"; investigating=$((investigating+1)) ;;
    paused) label="Parked" ;;
    concluded) label="Campaign concluded"; concluded=$((concluded+1)) ;;
    graduated) label="Moved to dedicated research" ;;
  esac
  completed=$(awk -F '\t' '{ total += $2 } END { print total+0 }' "problems/$id/PROGRESS.tsv")
  progress=$(printf '<div class="research-progress"><span>Research milestones · %s/5 (%s%%)</span><progress max="5" value="%s" aria-label="Research milestones completed">%s/5</progress></div>' "$completed" "$((completed*20))" "$completed" "$completed")
  safe_title=$(printf '%s' "$title" | escape_html)
  mkdir -p "$out/problems/$id"
  {
    header "$safe_title" "../.."
    printf '<a class="back" href="../../#problems">← All problems</a><article class="statement"><p class="eyebrow">%s · %s</p><p class="discipline">%s</p><h1>%s</h1>\n' "$id" "$label" "$discipline" "$safe_title"
    printf '%s\n' "$progress"
    printf '%s\n' '<aside class="research-note"><strong>Research notebook.</strong> This page presents a personal research question and an AI-assisted provisional formulation. Publication does not assert novelty, feasibility or an open problem in the literature. Preliminary examples and limitations are not machine-checked results.</aside>'
    pandoc --from=markdown-raw_html-raw_tex --to=html5 --mathml "$public"
    printf '<p class="source"><a href="https://github.com/sguzman/zetesis/tree/main/problems/%s">Research sources on GitHub ↗</a></p></article>\n' "$id"
    footer
  } > "$out/problems/$id/index.html"
  printf '<li data-problem data-status="%s" data-discipline="%s"><a class="problem" href="problems/%s/"><span class="eyebrow">%s · %s</span><h3>%s</h3>%s<span class="read">Read question →</span></a></li>\n' "$status" "$discipline" "$id" "$id" "$label" "$safe_title" "$progress" >> "$cards/$discipline"
done < problems/registry.tsv
{
  header "Research inquiry" "."
  cat <<'EOF'
<section class="hero"><p class="eyebrow">A personal research laboratory</p><h1>Questions worth<br>asking.</h1><p class="intro">An archive of mathematical, computational, economic and other formalizable questions pursued for the pleasure of understanding.</p><a class="cta" href="#problems">Explore the archive ↓</a></section>
EOF
  printf '<section class="metrics" aria-label="Archive statistics"><div><strong>%s</strong><span>Published questions</span></div><div><strong>%s</strong><span>Under investigation</span></div><div><strong>%s</strong><span>Concluded campaigns</span></div></section>\n' "$published" "$investigating" "$concluded"
  printf '<section id="problems"><p class="eyebrow">01 / Problem archive</p><h2>Research questions</h2><p>These are ideas and provisional models, not completed research results. Unresolved here does not imply unsolved in the literature. Progress tracks completed milestones, including initial intake, not proximity to a proof. Parked questions carry no obligation to resume.</p>\n'
  if (( published == 0 )); then
    printf '<div class="empty"><span class="empty-symbol" aria-hidden="true">∃</span><h3>The archive begins here.</h3><p>No questions have been published yet. As investigations are formulated and approved for presentation, they will appear here.</p></div>\n'
  else
    cat <<'EOF'
<div class="archive-controls" id="archive-controls" hidden>
  <label for="archive-search">Search title or ID<input type="search" id="archive-search" placeholder="e.g. ZET-0028 or kernel"></label>
  <label for="archive-discipline">Discipline<select id="archive-discipline"><option value="">All disciplines</option>
EOF
    for group in "${disciplines[@]}"; do
      [[ -f "$cards/$group" ]] && printf '<option>%s</option>\n' "$group"
    done
    cat <<'EOF'
</select></label>
<label for="archive-status">Status<select id="archive-status"><option value="">All statuses</option><option value="paused">Parked</option><option value="inbox">Inbox</option><option value="formalizing">In formulation</option><option value="exploring">Exploring</option><option value="proving">Proving</option><option value="concluded">Campaign concluded</option><option value="graduated">Graduated</option></select></label>
<button type="button" id="archive-reset">Clear filters</button>
</div>
<p class="filter-count" id="archive-count" role="status" aria-live="polite"></p>
EOF
    for group in "${disciplines[@]}"; do
      [[ -f "$cards/$group" ]] || continue
      count=$(wc -l < "$cards/$group")
      printf '<section class="discipline-group" data-group><h3>%s <span class="group-count">(%s)</span></h3><ul class="problems">\n' "$group" "$count"
      cat "$cards/$group"
      printf '</ul></section>\n'
    done
    printf '<p id="archive-empty" hidden>No matching questions. Try clearing the filters.</p><script src="./filter.js" defer></script>\n'
  fi
  cat <<'EOF'
</section><section id="about"><p class="eyebrow">02 / About</p><h2>Inquiry for its own sake.</h2><p>Zetesis is a laboratory for questions that need not have commercial value, academic prestige or even a novel answer. Formal definitions, computational evidence, counterexamples and unsuccessful approaches are all valuable. Conjectures are distinguished from proofs; literature status and review limitations belong on each problem page.</p><p>Research is conducted in the public source repository. This site presents explicitly approved questions and preliminary formulations, including ideas that may never be pursued. AI assistance is used to organize and minimally formalize the author’s ideas; no review or solution is implied by publication.</p></section>
EOF
  footer
} > "$out/index.html"
printf 'Built %s published problem pages in %s.\n' "$published" "$out"
