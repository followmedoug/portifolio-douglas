#!/bin/bash
set -e

cd /root/portifolio/portifolio-douglas

echo "==> Ativando Node 24..."
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use 24

echo "==> Instalando dependências..."
pnpm install

echo "==> Instalando componentes ReactBits..."
echo "y" | pnpm dlx jsrepo add https://reactbits.dev/backgrounds/soft-aurora || true
echo "y" | pnpm dlx jsrepo add https://reactbits.dev/animations/logo-loop || true
echo "y" | pnpm dlx jsrepo add https://reactbits.dev/components/border-glow || true

echo "==> DONE"
