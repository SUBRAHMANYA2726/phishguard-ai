# 🚀 Production Deployment Guide – PhishGuard AI

This guide documents the procedures for deploying the PhishGuard AI platform to production environments using Docker Compose, Gunicorn, and Nginx.

---

## 🐳 Docker Deployment (Recommended)

Docker isolates execution dependencies (Python stack, Node.js builder, Nginx proxy) and guarantees identical behavior across environments.

### 1. Build and Run Multi-Container Stack

Ensure your `.env` variables are set correctly:
```bash
cp .env.example .env
# Open and edit values (set FLASK_ENV=production, update SECRET_KEY)
```

Run compose in detached mode:
```bash
docker-compose up -d --build
```

Verify that both containers are running and healthy:
```bash
docker-compose ps
```

Expected output:
```
NAME                  IMAGE                        COMMAND                  SERVICE             CREATED             STATUS                    PORTS
phishguard-backend    phishguard-ai/backend:1.0.0  "python -m gunicorn …"   backend             10 seconds ago      Up 9 seconds (healthy)    0.0.0.0:5000->5000/tcp
phishguard-frontend   phishguard-ai/frontend:1.0.0 "nginx -g 'daemon of…"   frontend            10 seconds ago      Up 9 seconds              0.0.0.0:3000->80/tcp
```

---

## 🔒 Production Gunicorn Configuration

In production, the Flask default development server must not be used. The backend is served via **Gunicorn** inside the Docker container, configured as follows:

- **Workers**: `4` (Formula: `2 * CPUs + 1` for I/O bound workloads)
- **Binding**: `0.0.0.0:5000`
- **Timeout**: `120` seconds
- **Logging**: Standard out and error redirected to stdout for centralized log aggregation.

To check container logs:
```bash
docker-compose logs -f backend
```

---

## ⚙️ Nginx Reverse Proxy Setup (Standard VM)

If deploying to a cloud VM (e.g. AWS EC2, DigitalOcean Droplet) without full container orchestration, use Nginx to reverse proxy ports to public routes.

### Nginx Configuration File (`/etc/nginx/sites-available/phishguard`)
```nginx
server {
    listen 80;
    server_name phishguard.yourdomain.com;

    # Redirect all HTTP traffic to HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name phishguard.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/phishguard.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/phishguard.yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Frontend Assets
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # API Backend Proxy
    location /api {
        proxy_pass http://127.0.0.1:5000/api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable proxy site and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/phishguard /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔒 Let's Encrypt SSL Setup

To generate free SSL certificates for HTTPS traffic, run the certbot utility:

```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d phishguard.yourdomain.com
```

Certbot automatically configures renew cron jobs:
```bash
sudo certbot renew --dry-run
```

---

## 💾 Model Updates in Production

To update the model dynamically in production without restarting containers, execute a POST request to `/api/retrain` with authorization headers (or restrict accessing this endpoint at the network firewall layer).

Alternative model update using container CLI command:
```bash
docker exec -it phishguard-backend python backend/phishing_detector.py
```
This script will retrain the model, overwrite `backend/model.joblib`, and hot-reload inside Flask's virtual environment.
