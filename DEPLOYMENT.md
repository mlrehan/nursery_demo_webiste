# Falgoon Little Star Nursery & Preschool — Deployment & Setup Guide

This guide provides simple, step-by-step instructions for getting the **Falgoon Little Star Nursery** application up and running in both a **Development Environment (Windows 11)** and a **Production Environment (Linux Ubuntu)**.

---

## 🌐 Quick Access & Live URLs

If the application is already deployed or running, you can access it through the following links:

| Environment | Service | URL |
| :--- | :--- | :--- |
| **Live Cloud (Development)** | Main Web Application | [https://ais-dev-nue5f2zdenqkvncmgezaki-710208849837.asia-east1.run.app](https://ais-dev-nue5f2zdenqkvncmgezaki-710208849837.asia-east1.run.app) |
| **Live Cloud (Preview / Shared)** | Main Web Application | [https://ais-pre-nue5f2zdenqkvncmgezaki-710208849837.asia-east1.run.app](https://ais-pre-nue5f2zdenqkvncmgezaki-710208849837.asia-east1.run.app) |
| **Local Machine** | Frontend (React + Vite) | `http://localhost:3009` |
| **Local Machine** | Backend REST API | `http://localhost:8009` |
| **Local Machine** | Interactive Swagger API Docs | `http://localhost:8009/docs` |
| **Local Machine** | ReDoc API Documentation | `http://localhost:8009/redoc` |

### Default Login Accounts (Pre-configured)

| Role | Email | Password | Access Capabilities |
| :--- | :--- | :--- | :--- |
| **Super Admin / Nursery Manager** | `admin@falgoonlittlestar.co.uk` | `AdminPass123!*` | Full CMS, RBAC, Gallery, Room editing, Inquiries, Logs |
| **Educator / Key Person** | `staff@falgoonlittlestar.co.uk` | `StaffPass123!*` | Room journals, daily attendance, children observations |
| **Parent / Guardian** | `parent@falgoonlittlestar.co.uk` | `ParentPass123!*` | Daily activity feed, meal reports, room routines |

---

## 🏗️ Architecture Overview

The system consists of three core components:
1. **Frontend (Port 3009)**: React 19 + TypeScript + Tailwind CSS + Lucide Icons + Motion.
2. **Backend (Port 8009)**: Python FastAPI + SQLAlchemy 2.0 (Async) + Alembic migrations + JWT Auth.
3. **Database (Port 15732)**: PostgreSQL 16 relational database with auto-migrated tables and initial seed data.

---

## 📦 Dockerfiles Reference & Configuration

All container configurations are pre-created in the repository. Below is the complete content of each Dockerfile for reference and manual creation if needed:

### 1. Development Frontend Dockerfile (`frontend/Dockerfile.dev`)
*Used by `docker-compose.dev.yml` to enable instant Hot Module Reloading (HMR) during code edits:*
```dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install all dependencies (including devDependencies for Vite)
RUN npm install

# Copy application source code
COPY . .

# Expose internal Vite dev server port
EXPOSE 3000

# Start Vite dev server with host binding for Docker port mapping
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
```

### 2. Production Frontend Dockerfile (`frontend/Dockerfile.prod` / `frontend/Dockerfile`)
*Used by `docker-compose.prod.yml` to create a lightweight, optimized production build served via static runner:*
```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Accept optional build argument for API URL during production Vite bundling
ARG VITE_API_URL=http://localhost:8009/api/v1
ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/dist ./dist

RUN npm install -g serve

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

### 3. Backend Dockerfile (`backend/Dockerfile`)
*Used by both development and production compose files for Python FastAPI:*
```dockerfile
FROM python:3.11-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    curl \
    netcat-traditional \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Fix Windows CRLF line endings on entrypoint script and make executable
RUN sed -i 's/\r$//' /app/entrypoint.sh && chmod +x /app/entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]
```

### 4. Backend Startup Entrypoint Script (`backend/entrypoint.sh`)
*Ensures PostgreSQL database is ready, applies Alembic migrations, runs database seeds, and starts Uvicorn:*
```bash
#!/usr/bin/env bash
set -e

# =========================================================
# Project paths
# =========================================================
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="$PROJECT_ROOT/.env"

cd "$SCRIPT_DIR"

# Docker Compose already injects the root .env through env_file.
if [ -f "/.dockerenv" ]; then
    echo "🐳 Docker environment detected."
    echo "🔧 Using environment variables injected by Docker Compose."
elif [ -f "$ENV_FILE" ]; then
    echo "🔧 Loading environment variables from $ENV_FILE..."
    set -a
    source "$ENV_FILE"
    set +a
fi

POSTGRES_SERVER="${POSTGRES_SERVER:-localhost}"
POSTGRES_PORT="${POSTGRES_PORT:-5432}"
ENVIRONMENT="${ENVIRONMENT:-development}"
UPLOAD_DIR="${UPLOAD_DIR:-./uploads}"
BACKEND_PORT="${BACKEND_PORT:-8009}"
UVICORN_WORKERS="${UVICORN_WORKERS:-4}"

export POSTGRES_SERVER POSTGRES_PORT ENVIRONMENT UPLOAD_DIR BACKEND_PORT UVICORN_WORKERS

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
        print(f"⏳ Waiting for PostgreSQL ({attempt}/{max_attempts})...")
        if attempt == max_attempts:
            print(f"❌ PostgreSQL connection failed: {exc}")
            sys.exit(1)
        time.sleep(2)
PY

echo "🔄 Running Alembic Database Migrations..."
python -m alembic upgrade head

echo "🌱 Running Idempotent Seed Data Script..."
python scripts/seed.py

if [ "$ENVIRONMENT" = "production" ]; then
    echo "🚀 Starting FastAPI server in production mode on port $BACKEND_PORT..."
    exec python -m uvicorn app.main:app --host 0.0.0.0 --port "$BACKEND_PORT" --workers "$UVICORN_WORKERS"
else
    echo "🚀 Starting FastAPI server in development mode on port $BACKEND_PORT..."
    exec python -m uvicorn app.main:app --host 0.0.0.0 --port "$BACKEND_PORT" --reload
fi
```

---

## 💻 PART 1: Development Setup on Windows 11

You have two options on Windows 11:
- **Method A (Recommended & Easiest)**: Using **Docker Desktop** (1 single command).
- **Method B (Native)**: Running Node.js, Python, and PostgreSQL natively in PowerShell.

---

### Method A: Docker Desktop on Windows 11 (Recommended)

#### Prerequisites:
1. **Docker Desktop for Windows**: [Download & Install Docker Desktop](https://www.docker.com/products/docker-desktop/) (Enable WSL2 backend during installation).
2. **Git for Windows**: [Download Git](https://git-scm.com/download/win).

#### Step-by-Step Instructions:

1. **Open PowerShell or Windows Terminal**:
   Press `Win + X` and select **Terminal** or **PowerShell**.

2. **Clone or Navigate to the Project Directory**:
   ```powershell
   cd C:\path\to\falgoon-nursery
   ```

3. **Create your `.env` File**:
   ```powershell
   Copy-Item .env.example .env
   ```

4. **Launch the Entire Stack with Docker Compose**:
   ```powershell
   docker compose -f docker-compose.dev.yml up --build
   ```

   *What this does automatically:*
   - Starts PostgreSQL on port `15732` (mapped from container 5432).
   - Waits for database readiness.
   - Runs Alembic database migrations.
   - Seeds default nursery rooms, daily schedules, gallery photos, and admin accounts.
   - Starts FastAPI backend with live reload on port `8009`.
   - Starts React frontend with hot module reload on port `3009`.

5. **Open in Your Browser**:
   - Web App: Open `http://localhost:3009`
   - API Docs: Open `http://localhost:8009/docs`

6. **To Stop the Application**:
   Press `Ctrl + C` in your terminal, or run:
   ```powershell
   docker compose -f docker-compose.dev.yml down
   ```

---

### Method B: Native Windows 11 Setup (Without Docker)

#### Prerequisites:
1. **Node.js (v20 or v22 LTS)**: [Download Node.js](https://nodejs.org/).
2. **Python (v3.11 or v3.12)**: [Download Python](https://www.python.org/downloads/) (*Check "Add Python to PATH" during install*).
3. **PostgreSQL 16**: [Download PostgreSQL for Windows](https://www.postgresql.org/download/windows/) (Configured on port `15732`, password `postgrespassword`).

#### Step 1: Prepare Database
Open `psql` or **pgAdmin 4** and create the database:
```sql
CREATE DATABASE falgoon_nursery;
```

#### Step 2: Set Up & Run Backend
Open a PowerShell window:
```powershell
cd C:\path\to\falgoon-nursery\backend

# 1. Create and activate a Python virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# 2. Install Python dependencies
pip install -r requirements.txt

# 3. Run database migrations and seed data
alembic upgrade head
python scripts/seed.py

# 4. Start the FastAPI server on port 8009
uvicorn app.main:app --host 0.0.0.0 --port 8009 --reload
```

#### Step 3: Set Up & Run Frontend
Open a **second** PowerShell window:
```powershell
cd C:\path\to\falgoon-nursery

# 1. Install frontend dependencies
npm install

# 2. Start the Vite development server on port 3009
npm run dev -- --port 3009
```

#### Step 4: Access the App
Open your browser at `http://localhost:3009`.

---

## 🐧 PART 2: Production Setup on Linux (Ubuntu 22.04 / 24.04 LTS)

For production deployment on an Ubuntu VPS/Server (e.g., DigitalOcean, AWS EC2, Hetzner, Linode, Google Cloud Compute Engine).

---

### Method 1: Production Deployment using Docker Compose (Recommended)

#### Step 1: Update Server & Install Docker & Docker Compose
Connect to your Ubuntu server via SSH:
```bash
ssh ubuntu@your-server-ip
```

Update system packages and install Docker:
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git ufw

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Log out and log back in for group changes to take effect, or run:
newgrp docker
```

#### Step 2: Clone Repository & Configure Environment
```bash
cd /opt
sudo git clone <your-repository-url> falgoon-nursery
sudo chown -R $USER:$USER /opt/falgoon-nursery
cd /opt/falgoon-nursery

# Create production environment configuration
cp .env.example .env
```

Edit `.env` and set strong production secrets:
```bash
nano .env
```
Ensure you update:
- `JWT_SECRET_KEY` (use a long random 64-character string)
- `POSTGRES_PASSWORD` (set a strong database password)
- `INITIAL_ADMIN_PASSWORD` (set your secure initial master admin password)
- `VITE_API_URL` (set to `https://api.yourdomain.com` or `https://yourdomain.com/api`)

#### Step 3: Build and Run in Detached Mode
```bash
docker compose -f docker-compose.prod.yml up -d --build
```

To verify all containers are healthy:
```bash
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f
```

---

### Step 4: Configure Domain, Nginx Reverse Proxy & SSL (HTTPS)

To make your application accessible securely on a custom domain (e.g., `https://falgoonlittlestar.co.uk`):

#### 1. Install Nginx and Certbot:
```bash
sudo apt install -y nginx certbot python3-certbot-nginx
```

#### 2. Create Nginx Site Configuration:
```bash
sudo nano /etc/nginx/sites-available/falgoon-nursery
```

Paste the following configuration (replace `yourdomain.com` with your actual domain):
```nginx
server {
    server_name yourdomain.com www.yourdomain.com;

    # Maximum file upload size for gallery and documents
    client_max_body_size 25M;

    # Frontend Reverse Proxy (Port 3009)
    location / {
        proxy_pass http://127.0.0.1:3009;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Backend API Reverse Proxy (Port 8009)
    location /api/ {
        proxy_pass http://127.0.0.1:8009/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Uploads & Media Assets (Port 8009)
    location /uploads/ {
        proxy_pass http://127.0.0.1:8009/uploads/;
        proxy_set_header Host $host;
    }
}
```

#### 3. Enable Site & Test Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/falgoon-nursery /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
```

#### 4. Setup Free Automated SSL with Let's Encrypt:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

#### 5. Configure Firewall (UFW):
```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

Your application is now live, secured with HTTPS, and auto-restarting on reboot!

---

## 🛠️ Useful Management Commands

### Viewing Container Logs:
```bash
# View backend logs
docker logs -f falgoon_backend_prod

# View frontend logs
docker logs -f falgoon_frontend_prod

# View database logs
docker logs -f falgoon_postgres_prod
```

### Database Backup (PostgreSQL Dump on Port 15732):
```bash
docker exec -t falgoon_postgres_prod pg_dump -U postgres falgoon_nursery > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Restoring Database from Backup:
```bash
cat backup_file.sql | docker exec -i falgoon_postgres_prod psql -U postgres -d falgoon_nursery
```

### Applying Code Updates in Production:
```bash
git pull origin main
docker compose -f docker-compose.prod.yml up -d --build
```

---

## ❓ Troubleshooting & FAQs

### 1. Port 3009, 8009 or 15732 is already in use
- **Windows**: Check running processes via Task Manager or run `netstat -ano | findstr :3009` and terminate the PID with `taskkill /PID <PID> /F`.
- **Linux**: Run `sudo lsof -i :3009` or `sudo fuser -k 3009/tcp`.

### 2. Database connection fails on startup
- If starting manually, make sure PostgreSQL service is running on port 15732:
  - Windows: Check `services.msc` -> **postgresql-x64-16**.
  - Linux: Run `sudo systemctl status postgresql`.
- If using Docker, the `entrypoint.sh` automatically polls until PostgreSQL is fully accepting connections before running Alembic migrations.

### 3. File uploads fail with 413 Payload Too Large
- Check your Nginx configuration contains `client_max_body_size 25M;` inside the `server {}` block.

---

## 📞 Support & Maintenance
For application inquiries or code updates, log into the Admin Dashboard with `admin@falgoonlittlestar.co.uk` to manage settings, content, and team members directly.
