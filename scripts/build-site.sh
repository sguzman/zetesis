#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash scripts/check.sh
command -v pandoc >/dev/null || { echo "Pandoc required" >&2; exit 1; }
out=_site
rm -rf -- "$out"
mkdir -p "$out/problems"
cp site/style.css "$out/style.css"
touch "$out/.nojekyll"
escape_html() { sed -e 's/\&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g' -e 's/"/\&quot;/g'; }
header() {
  local title="$1" prefix="$2"
  cat <<EOF
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>$title · Zetesis</title><meta name="description" content="A personal archive of mathematical questions and investigations."><link rel="stylesheet" href="$prefix/style.css"></head>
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
cards=$(mktemp)
trap 'rm -f "$cards"' EXIT
while IFS=$'\t' read -r id status title next_action || [[ -n "$id" ]]; do
  [[ "$id" == id ]] && continue
  public="problems/$id/PUBLIC.md"
  [[ -f "$public" ]] || continue
  [[ -s "$public" && ! -L "$public" ]] || { echo "Invalid public statement: $public" >&2; exit 1; }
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
    printf '<a class="back" href="../../#problems">← All problems</a><article class="statement"><p class="eyebrow">%s · %s</p><h1>%s</h1>\n' "$id" "$label" "$safe_title"
    printf '%s\n' "$progress"
    pandoc --from=markdown-raw_html-raw_tex --to=html5 --mathml "$public"
    printf '<p class="source"><a href="https://github.com/sguzman/zetesis/tree/main/problems/%s">Research sources on GitHub ↗</a></p></article>\n' "$id"
    footer
  } > "$out/problems/$id/index.html"
  printf '<li><a class="problem" href="problems/%s/"><span class="eyebrow">%s · %s</span><h3>%s</h3>%s<span class="read">Read problem →</span></a></li>\n' "$id" "$id" "$label" "$safe_title" "$progress" >> "$cards"
done < problems/registry.tsv
{
  header "Mathematical inquiry" "."
  cat <<'EOF'
<section class="hero"><p class="eyebrow">A personal mathematical laboratory</p><h1>Questions worth<br>asking.</h1><p class="intro">An archive of mathematical curiosities, invented systems, and investigations pursued for the pleasure of understanding.</p><a class="cta" href="#problems">Explore the archive ↓</a></section>
EOF
  printf '<section class="metrics" aria-label="Archive statistics"><div><strong>%s</strong><span>Published questions</span></div><div><strong>%s</strong><span>Under investigation</span></div><div><strong>%s</strong><span>Concluded campaigns</span></div></section>\n' "$published" "$investigating" "$concluded"
  printf '<section id="problems"><p class="eyebrow">01 / Problem archive</p><h2>Mathematical questions</h2><p>These are questions of personal research interest. Unresolved here does not imply unsolved in the mathematical literature. Progress tracks completed research milestones, not proximity to a proof. Parked questions carry no obligation to resume.</p>\n'
  if (( published == 0 )); then
    printf '<div class="empty"><span class="empty-symbol" aria-hidden="true">∃</span><h3>The archive begins here.</h3><p>No questions have been published yet. As investigations are formulated and approved for presentation, they will appear here.</p></div>\n'
  else
    printf '<ul class="problems">\n'; cat "$cards"; printf '</ul>\n'
  fi
  cat <<'EOF'
</section><section id="about"><p class="eyebrow">02 / About</p><h2>Inquiry for its own sake.</h2><p>Zetesis is a laboratory for questions that need not have commercial value, academic prestige or even a novel answer. Formal definitions, computational evidence, counterexamples and unsuccessful approaches are all valuable. Conjectures are distinguished from proofs; literature status and review limitations belong on each problem page.</p><p>Research is conducted in the public source repository. This site presents only selected, explicitly approved problem statements.</p></section>
EOF
  footer
} > "$out/index.html"
printf 'Built %s published problem pages in %s.\n' "$published" "$out"
