#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [[ ! -x node_modules/.bin/next && ! -x ../node_modules/.bin/next ]]; then
  npm ci
fi
echo "La Taste will open at http://localhost:3000. Keep this window open. Press Control+C to stop."
(
  for (( attempt=0; attempt<60; attempt++ )); do
    if curl --silent --fail --max-time 5 http://127.0.0.1:3000/ | grep -q 'La Taste French Boutique'; then
      open 'http://localhost:3000'
      exit
    fi
    sleep 1
  done
) &
npm run dev -- --port 3000
