#!/bin/bash
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# Install uipro-cli and initialize UI/UX Pro Max skill for Claude Code
if ! command -v uipro &> /dev/null; then
  npm install -g uipro-cli
fi

# Re-run init to ensure skill files are up to date
uipro init --ai claude
