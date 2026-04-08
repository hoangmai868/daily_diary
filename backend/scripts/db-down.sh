#!/usr/bin/env bash
set -euo pipefail

CONTAINER_NAME="diary-postgres"

if docker ps --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  docker stop "${CONTAINER_NAME}" >/dev/null
  echo "Container ${CONTAINER_NAME} stopped."
fi

if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  docker rm "${CONTAINER_NAME}" >/dev/null
  echo "Container ${CONTAINER_NAME} removed."
fi
