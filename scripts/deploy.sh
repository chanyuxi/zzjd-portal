#!/bin/sh
# The runner sends this script as the SSH command and the Git archive on stdin.
set -eu
cd /opt/zzjd-portal
if [ ! -s .env ]; then
  echo 'Set DOMAIN in /opt/zzjd-portal/.env before deploying.' >&2
  exit 1
fi

mkdir -p releases
release=$(mktemp -d "releases/${revision:?Missing commit SHA}.XXXXXXXX")
tar -xzf - -C "$release"
ln -s ../../.env "$release/.env"

(
  cd "$release"
  unset DOMAIN
  # A stable project name keeps the same containers and certificate volumes across releases.
  docker compose -p zzjd-portal up -d --build --wait --wait-timeout 120
  docker compose -p zzjd-portal exec -T caddy wget -q -O /dev/null http://web/sitemap.xml
)

ln -sfnT "$release" current
echo "Deployed $revision"
