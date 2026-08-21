#!/usr/bin/env bash
set -e

echo "🚀 Checking PostgreSQL connection at $POSTGRES_SERVER:$POSTGRES_PORT..."
while ! nc -z "$POSTGRES_SERVER" "$POSTGRES_PORT"; do
  echo "⏳ Waiting for PostgreSQL database to be ready..."
  sleep 1
done
echo "✅ PostgreSQL is ready and accepting connections!"

echo "🔄 Running Alembic database migrations..."
alembic upgrade head

echo "🌱 Running Idempotent Seed Data Script..."
python scripts/seed.py

if [ "$ENVIRONMENT" = "production" ]; then
  echo "🚀 Starting FastAPI server in production mode on port 8000..."
  exec uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
else
  echo "🚀 Starting FastAPI server in development mode (with live reload) on port 8000..."
  exec uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
fi