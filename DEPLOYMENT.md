# Deployment Guide — `apply.learnifyops.com`

This application is isolated so it can run alongside `learnifyops.com` on a VPS (Ubuntu + Nginx + PM2 + Certbot) or managed Node host without modifying existing production routes or tables.

## 1. DNS Record
Add an `A` (or `CNAME`) record in your DNS provider:
- **Type:** `A`
- **Host / Name:** `dba`
- **Value:** `<YOUR_SERVER_IPV4>`
- **TTL:** `300`

## 2. Build & Database Migration
```bash
npm ci
cp .env.example .env.production
# Edit .env.production with production DATABASE_URL, NEXT_PUBLIC_GTM_ID, and NEXT_PUBLIC_SHOW_QA_INSPECTOR=false

npx prisma generate
npx prisma migrate deploy
npm run build
```

## 3. Run Isolated Process with PM2
```bash
pm2 start npm --name "learnifyops-dba" -- start
pm2 save
```
*(Runs on port `3005` by default per `package.json`, avoiding conflicts with port `3000`.)*

## 4. Nginx Reverse Proxy (`/etc/nginx/sites-available/apply.learnifyops.com`)
```nginx
server {
    listen 80;
    server_name apply.learnifyops.com;

    location / {
        proxy_pass http://127.0.0.1:3005;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Enable site & issue SSL via Certbot:
```bash
sudo ln -s /etc/nginx/sites-available/apply.learnifyops.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d apply.learnifyops.com
```

## 5. Health Check & Rollback
- **Health endpoint:** `curl -I https://apply.learnifyops.com/api/health` → expects HTTP `200` with `{"status":"ok"}`.
- **Rollback:** Keep previous release directory or Git tag, switch symlink / `git checkout <prev-tag>`, run `npm run build && pm2 reload learnifyops-dba`.
