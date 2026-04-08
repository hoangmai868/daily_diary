#!/usr/bin/env bash
set -euo pipefail

CONTAINER_NAME="diary-postgres"
MAX_RETRIES=30
SLEEP_SECONDS=2

if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  running_container=$(docker ps --filter "publish=5432" --format '{{.Names}}' | awk 'NR==1{print $1}')
  if [ -z "${running_container}" ]; then
    echo "Container ${CONTAINER_NAME} is not running."
    exit 1
  fi
  CONTAINER_NAME="${running_container}"
fi

attempt=1
until docker exec "${CONTAINER_NAME}" pg_isready -U postgres -d diary_dev >/dev/null 2>&1; do
  if [ ${attempt} -ge ${MAX_RETRIES} ]; then
    echo "Postgres not ready after ${MAX_RETRIES} attempts."
    exit 1
  fi
  echo "Waiting for Postgres to be ready (${attempt}/${MAX_RETRIES})..."
  attempt=$((attempt + 1))
  sleep ${SLEEP_SECONDS}
done

echo "Postgres is ready."
