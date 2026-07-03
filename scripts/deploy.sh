#!/usr/bin/env bash
# Build for GitHub Pages and publish dist/ to the gh-pages branch.
# Usage: npm run deploy
set -euo pipefail
cd "$(dirname "$0")/.."

BASE="/zen-barefoot/"

npm run build -- --base="$BASE"

# Public-dir images are referenced as absolute "/img/…" strings inside the JS
# bundle; Vite only rewrites statically imported assets, so prefix them here.
for f in dist/assets/*.js; do
  sed -i '' "s|\"/img/|\"${BASE}img/|g; s|'/img/|'${BASE}img/|g" "$f"
done

# SPA fallback: GitHub Pages serves 404.html for unknown routes.
cp dist/index.html dist/404.html
touch dist/.nojekyll

# Publish dist as the gh-pages branch (fresh orphan commit each deploy).
git -C dist init -q
git -C dist checkout -q -b gh-pages
git -C dist add -A
git -C dist commit -qm "Deploy $(date '+%Y-%m-%d %H:%M')"
git -C dist push -f "$(git remote get-url origin)" gh-pages
rm -rf dist/.git

echo "Deployed. Live at: https://btflord.github.io/zen-barefoot/"
