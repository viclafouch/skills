set -euo pipefail
case_dir="$(cd "$(dirname "$0")" && pwd)"
cp -R "$case_dir/../shop/." .
[ ! -f "$case_dir/AGENTS.md" ] || cp "$case_dir/AGENTS.md" .
git init -q
git add -A
git -c user.name=Shop -c user.email=shop@example.test commit -qm 'feat: open the shop'
