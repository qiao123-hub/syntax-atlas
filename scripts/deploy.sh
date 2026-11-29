#!/usr/bin/env bash
# 一键部署到 GitHub Pages
# 用法：GH_TOKEN=ghp_xxx bash scripts/deploy.sh [repo-name] [username]
set -euo pipefail

REPO="${1:-syntax-atlas}"
USER_NAME="${2:-qiao123-hub}"
TOKEN="${GH_TOKEN:-}"

if [ -z "$TOKEN" ]; then
  echo "缺少 GH_TOKEN。用法：GH_TOKEN=ghp_xxx bash scripts/deploy.sh"
  exit 1
fi

cd "$(dirname "$0")/.."

if [ ! -d .git ]; then
  git init -q
  git checkout -q -b main
fi

git add -A
if ! git diff --cached --quiet; then
  git -c user.name="SYNTAX" -c user.email="deploy@local" commit -qm "feat: 49 languages, foundations, AI tutor, online compiler"
fi

REMOTE="https://x-access-token:${TOKEN}@github.com/${USER_NAME}/${REPO}.git"

# 创建仓库（已存在则忽略）
curl -s -o /dev/null -w "%{http_code}" -X POST https://api.github.com/user/repos \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  -d "{\"name\":\"${REPO}\",\"public\":true,\"description\":\"SYNTAX · 编程课程站：49 门语言 + 计算机基础 + AI 助教 + 在线编译\"}" >/dev/null || true

git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
git push -q -u origin main --force

# 启用 Pages：优先 Actions 工作流
curl -s -X POST "https://api.github.com/repos/${USER_NAME}/${REPO}/pages" \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  -d '{"build_type":"workflow"}' >/dev/null || \
curl -s -X PUT "https://api.github.com/repos/${USER_NAME}/${REPO}/pages" \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  -d '{"build_type":"workflow"}' >/dev/null || true

echo "已推送。等 Actions 完成后访问：https://${USER_NAME}.github.io/${REPO}/"
