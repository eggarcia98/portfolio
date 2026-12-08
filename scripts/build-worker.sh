#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# Give Vercel's local build the same project metadata as next-on-pages.
mkdir -p .vercel
if [[ ! -e .vercel/project.json ]]; then
    printf '%s\n' '{"projectId":"_","orgId":"_","settings":{"framework":"nextjs"}}' > .vercel/project.json
fi

export CI=1 NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 VERCEL_TELEMETRY_DISABLED=1
npm exec --yes --package=node@20.15.1 --package=pnpm@10.11.1 --package=vercel@50.40.0 -- vercel build
npm exec --yes --package=@cloudflare/next-on-pages@1.13.16 -- next-on-pages --skip-build

printf '/_worker.js/\n/_routes.json\n' > .vercel/output/static/.assetsignore
