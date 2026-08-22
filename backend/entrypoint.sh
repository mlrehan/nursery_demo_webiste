#!/usr/bin/env bash
set -e

# =========================================================
# Project paths
# =========================================================
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="$PROJECT_ROOT/.env"

cd "$SCRIPT_DIR"

# =========================================================
# Environment loading
# =========================================================
# Docker Compose already injects the root .env through env_file.
# Only source the root .env when this script is run manually
# outside Docker (for example from Windows Git Bash).
if [ -f "/.dockerenv" ]; then
    echo "🐳 Docker environment detected."
    echo "🔧 Using environment variables injected by Docker Compose."
elif [ -f "$ENV_FILE" ]; then
    echo "🔧 Loading environment variables from $ENV_FILE..."
    set -a
    source "$ENV_FILE"
    set +a
    echo "✅ Environment variables loaded successfully."
else
    echo "⚠️ .env file not found at: $ENV_FILE"
    echo "🔧 Using existing process environment variables/defaults."
fi

# =========================================================
# Defaults
# =========================================================
POSTGRES_SERVER="${POSTGRES_SERVER:-localhost}"
POSTGRES_PORT="${POSTGRES_PORT:-5432}"
ENVIRONMENT="${ENVIRONMENT:-development}"
UPLOAD_DIR="${UPLOAD_DIR:-./uploads}"
BACKEND_PORT="${BACKEND_PORT:-8009}"
UVICORN_WORKERS="${UVICORN_WORKERS:-4}"

export POSTGRES_SERVER POSTGRES_PORT ENVIRONMENT UPLOAD_DIR BACKEND_PORT UVICORN_WORKERS

echo "🔍 Environment : $ENVIRONMENT"
echo "🔍 Upload dir  : $UPLOAD_DIR"

mkdir -p "$UPLOAD_DIR"

# =========================================================
# Wait for global PostgreSQL
# =========================================================
echo "🚀 Checking PostgreSQL connection..."

python - <<'PY'
import os
import socket
import sys
import time

host = os.environ["POSTGRES_SERVER"]
port = int(os.environ["POSTGRES_PORT"])
max_attempts = 60

for attempt in range(1, max_attempts + 1):
    try:
        with socket.create_connection((host, port), timeout=3):
            print("✅ PostgreSQL is ready and accepting connections!")
            sys.exit(0)
    except OSError as exc:
        print(
            f"⏳ Waiting for PostgreSQL "
            f"({attempt}/{max_attempts})..."
        )
        if attempt == max_attempts:
            print(f"❌ PostgreSQL connection failed: {exc}")
            sys.exit(1)
        time.sleep(2)
PY

# =========================================================
# Database migrations
# =========================================================
echo "🔄 Running Alembic database migrations..."
python -m alembic upgrade head

# =========================================================
# Idempotent seed
# =========================================================
echo "🌱 Running Idempotent Seed Data Script..."
python scripts/seed.py

# =========================================================
# Start FastAPI
# =========================================================
if [ "$ENVIRONMENT" = "production" ]; then
    echo "🚀 Starting FastAPI server in production mode..."
    echo "🔌 Port    : $BACKEND_PORT"
    echo "👷 Workers : $UVICORN_WORKERS"

    exec python -m uvicorn app.main:app \
        --host 0.0.0.0 \
        --port "$BACKEND_PORT" \
        --workers "$UVICORN_WORKERS" \
        --proxy-headers \
        --forwarded-allow-ips="*"
else
    echo "🚀 Starting FastAPI server in development mode..."
    echo "🔌 Port : $BACKEND_PORT"

    exec python -m uvicorn app.main:app \
        --host 0.0.0.0 \
        --port "$BACKEND_PORT" \
        --reload
fi
