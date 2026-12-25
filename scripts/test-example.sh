#!/bin/sh
# Installs the packed tarball, not the source, into examples/node and runs its checks.
# PACKAGE is the directory of the package under test.
set -eu
PACKAGE=packages/example
rm -f examples/node/*.tgz
pnpm --dir "$PACKAGE" pack --pack-destination "$PWD/examples/node" --silent
mv examples/node/*.tgz examples/node/package.tgz
cd examples/node
pnpm install --force --reporter=silent
pnpm typecheck
pnpm test
