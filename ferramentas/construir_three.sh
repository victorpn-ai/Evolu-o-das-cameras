#!/usr/bin/env bash
# Gera src/vendor/three-mini.js (three.js tree-shaken, IIFE, minificado) a partir de ferramentas/three-entrada.js.
# O three e o esbuild são instalados FORA do repositório (padrão /tmp/b3; mude com B3=/outro/dir).
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
B3="${B3:-/tmp/b3}"
if [ ! -d "$B3/node_modules/three" ]; then mkdir -p "$B3" && (cd "$B3" && npm init -y >/dev/null && npm install three esbuild); fi
mkdir -p "$R/src/vendor"
cp "$R/ferramentas/three-entrada.js" "$B3/entrada.js"
(cd "$B3" && npx esbuild entrada.js --bundle --format=iife --minify --tree-shaking=true --legal-comments=none --target=es2019 --outfile="$R/src/vendor/three-mini.js")
echo "three $(node -e "console.log(require('$B3/node_modules/three/package.json').version)") -> $(wc -c < "$R/src/vendor/three-mini.js") bytes"
