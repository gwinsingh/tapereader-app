#!/usr/bin/env bash
# Blog: copy the generator, the posts and the built pages into the deployment worktree (branch blog, which tracks
# origin/main) and show what changed. It does NOT commit or push; do that by hand after looking at the diff:
#   bash scripts/blog/publish.sh    (it builds the pages in the worktree)
#   cd ~/tapereader-worktrees/blog && git add -A scripts/blog scripts/home web/public/research web/public/home web/lib/blog-latest.json \
#     && git commit -m "Blog: <what changed>" && git push origin blog:main
# The main checkout stays on its own branch; nothing there is staged, stashed or switched.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/../.." && pwd)"
WT="${WT:-$HOME/tapereader-worktrees/blog}"
[ -d "$WT/.git" ] || [ -f "$WT/.git" ] || { echo "no worktree at $WT (git worktree add \"$WT\" -b blog origin/main)"; exit 1; }
git -C "$WT" pull --ff-only origin main
# generator, posts, research notes
rm -rf "$WT/scripts/blog"; mkdir -p "$WT/scripts/blog"
( cd "$SRC/scripts/blog" && tar cf - . ) | ( cd "$WT/scripts/blog" && tar xf - )
# unreviewed drafts stay out of the public repository: a post with "draft: true" is not copied, nor are its fact sheet
# and review log (the figure test is the one draft that is kept)
for f in "$WT"/scripts/blog/posts/*.md; do
  case "$f" in *figure-test.md) continue;; esac
  if grep -q '^draft: true' "$f"; then
    slug="$(basename "$f" .md | sed 's/^[0-9]\{4\}-[0-9]\{2\}-[0-9]\{2\}-//')"
    rm -f "$f" "$WT"/scripts/blog/research/*/"$slug".facts.md "$WT"/scripts/blog/research/*/"$slug".review.md
  fi
done
# working notes stay local: run ledgers, plans and reviewers' leads quote the author's instructions and budget
rm -f "$WT"/scripts/blog/research/edition2/*.md "$WT"/scripts/blog/research/*/RUN.md "$WT"/scripts/blog/research/*/PLAN.md "$WT"/scripts/blog/research/*/LEADS.md
# fact-sheet stubs of posts that do not exist yet
for f in "$WT"/scripts/blog/research/investor-styles/*.facts.md; do
  slug="$(basename "$f" .facts.md)"
  ls "$WT"/scripts/blog/posts/*-"$slug".md >/dev/null 2>&1 || ls "$SRC"/scripts/blog/posts/*-"$slug".md >/dev/null 2>&1 || case "$slug" in ackman|buffett|burry|dalio|druckenmiller|griffin|lynch|simons|macro-primer|quant-primer|value-primer) ;; *) rm -f "$f";; esac
done
# trader-styles: fact sheets and review logs go public only with their post
for f in "$WT"/scripts/blog/research/trader-styles/*.facts.md "$WT"/scripts/blog/research/trader-styles/*.review.md; do
  [ -e "$f" ] || continue
  slug="$(basename "$f" | sed 's/.facts.md$//; s/.review.md$//')"
  ls "$WT"/scripts/blog/posts/*-"$slug".md >/dev/null 2>&1 || rm -f "$f"
done
# working notes (fact sheets, review logs, briefs, templates) stay on this laptop: they hold unverified leads and blunt judgements about living people
find "$WT/scripts/blog/research" -type f -name '*.md' -delete
# notes that are being rewritten right now (research/edition2/in-progress.txt, one slug a line) stay as they are published
P="$SRC/scripts/blog/research/edition2/in-progress.txt"
if [ -s "$P" ]; then
  # one git call for all of them (a call per note took minutes and once hung)
  KEEP="$(tr -d '\r ' < "$P" | grep . | sort -u)"
  for slug in $KEEP; do rm -rf "$WT"/scripts/blog/interactive/"$slug"-* "$WT/scripts/blog/research/edition2/$slug" "$WT"/scripts/blog/posts/*-"$slug".md "$WT"/scripts/blog/books/"$slug"-*.json "$WT"/scripts/blog/site/assets/books/"$slug"-*; done   # a note that is new and unfinished leaves nothing behind
  LIST="$(mktemp)"
  RX="$(echo "$KEEP" | paste -sd'|')"
  git -C "$WT" ls-tree -r --name-only HEAD -- scripts/blog/posts scripts/blog/interactive scripts/blog/research/edition2 scripts/blog/books scripts/blog/site/assets/books | grep -E "^scripts/blog/(posts/[0-9-]{10}-($RX)\.md|interactive/($RX)-[^/]*|research/edition2/($RX)/.*|books/($RX)-[^/]*|site/assets/books/($RX)-.*)$" > "$LIST" || true
  if [ -s "$LIST" ]; then timeout 90 git -C "$WT" checkout -q HEAD --pathspec-from-file="$LIST" || { echo "error: published versions not restored"; exit 1; }; fi
  echo "kept as published: $(echo "$KEEP" | wc -l) notes"; rm -f "$LIST"
fi
rm -f "$WT"/scripts/blog/research/edition2/in-progress.txt "$WT"/scripts/blog/research/edition2/ready.txt "$WT"/scripts/blog/research/edition2/*.sh "$WT"/scripts/blog/interactive/demo-* "$WT"/scripts/blog/books/demo-*
rm -rf "$WT"/scripts/blog/site/assets/books/demo-*
# downloaded data (prices, tables, pages of other sites) stays on this laptop: the scripts beside it fetch it again, and the build does not read it
rm -f "$WT"/scripts/blog/research/edition2/reader-first/*.bak
find "$WT/scripts/blog/research/edition2" -type f \( -size +200k -o -name '*.json' -o -name '*.csv' -o -name '*.tsv' -o -name '*.txt' -o -name '*.html' -o -name '*.htm' -o -name '*.pdf' -o -name '*.xls*' \) -delete
# retired helpers, templates and test pictures stay here
find "$WT/scripts/blog/research" -type f \( -name '*.done' -o -name '*.png' -o -name '*.jpg' -o -name '*.bak' \) -delete
find "$WT/scripts/blog/research" -type d \( -name tmp -o -name shots \) -prune -exec rm -rf {} +
# helper scripts that name a folder of this laptop stay here (they only moved text about)
grep -rlE 'C:(/|\\\\)+Users|/c/Users/' "$WT/scripts/blog/research" 2>/dev/null | tr '\n' '\0' | xargs -0 -r rm -f || true
# the home page: six views of one front door (scripts/home)
rm -rf "$WT/scripts/home"; mkdir -p "$WT/scripts/home"
( cd "$SRC/scripts/home" && tar cf - --exclude=preview --exclude=shots --exclude='*.md' --exclude='chooser*' . ) | ( cd "$WT/scripts/home" && tar xf - )
# the pages are built from the copy, so that what is public is exactly what is in the repository
( cd "$WT" && node scripts/blog/build.js | grep "^Built" && node scripts/home/build.js | tail -1 )
# studies that are linked from the blog and live outside it (copied only when asked: bash publish.sh --studies)
if [ "${1:-}" = "--studies" ]; then
  mkdir -p "$WT/web/public/studies"
  rm -rf "$WT/web/public/studies/ai-buildout-atlas"; cp -r "$SRC/web/public/studies/ai-buildout-atlas" "$WT/web/public/studies/ai-buildout-atlas"
  # "2026, seen from a distance": the page and its generator (scripts/yearreview)
  rm -rf "$WT/web/public/studies/year-2026" "$WT/scripts/yearreview"; cp -r "$SRC/web/public/studies/year-2026" "$WT/web/public/studies/year-2026"; cp -r "$SRC/scripts/yearreview" "$WT/scripts/yearreview"
fi
git -C "$WT" status --short | sed -n '1,30p'
echo "files changed: $(git -C "$WT" status --short | wc -l) | blog size: $(du -sh "$WT/web/public/research" | cut -f1)"
