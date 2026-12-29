#!/usr/bin/env bash
set -euo pipefail

ssh nuno@jaws bash -s <<'EOF'
set -euo pipefail
cd /var/www/nitida/

eval "$(ssh-agent -s)"
ssh-add ~/.ssh/nitida

git pull

cd www
# System Node (22 on jaws). The nvm copies were removed from the server on
# 2026-12-14. Logged so a failed build shows which version it ran on.
echo "node $(node -v)"

npm install
npm run build
EOF
