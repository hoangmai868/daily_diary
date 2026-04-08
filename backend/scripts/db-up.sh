#!/usr/bin/env bash
set -euo pipefail

CONTAINER_NAME="diary-postgres"
POSTGRES_USER="postgres"
POSTGRES_PASSWORD="postgres"
POSTGRES_DB="diary_dev"

if docker ps --filter "publish=5432" --format '{{.Names}}' | grep -q "."; then
  echo "Postgres already running on port 5432."
  exit 0
fi

if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "Container ${CONTAINER_NAME} already exists."
  docker start "${CONTAINER_NAME}" >/dev/null
  echo "Container ${CONTAINER_NAME} started."
  exit 0
fi

docker run --name "${CONTAINER_NAME}" \
  -e POSTGRES_USER="${POSTGRES_USER}" \
  -e POSTGRES_PASSWORD="${POSTGRES_PASSWORD}" \
  -e POSTGRES_DB="${POSTGRES_DB}" \
  -p 5432:5432 \
  -d postgres:16

echo "Container ${CONTAINER_NAME} created and started."
