# Nodi Growth Control Room - Backend V1

This is the Foundation Backend Module for the Nodi Growth Control Room V1. It uses Node.js, Express, and better-sqlite3 for ultra-fast, local data storage perfect for an MVP.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server (development or production):
   ```bash
   npm start
   ```

   *When the server starts, it automatically initializes the SQLite database (`db.sqlite`) using `schema.sql` and `seed.sql`.*

3. Test the Health endpoint:
   ```bash
   curl http://localhost:3000/health
   ```

4. Test Core APIs:
   - Users: `curl http://localhost:3000/api/users`
   - Initiatives: `curl http://localhost:3000/api/initiatives`

## Deployment Notes (VPS + Systemd / PM2)

For production deployment on an Ubuntu VPS, you can use PM2 or systemd.

### Option 1: PM2 (Recommended for Node)
```bash
# Install PM2 globally
npm install -g pm2

# Start the app
pm2 start src/server.js --name "control-room-api"

# Save the PM2 list to auto-start on server reboot
pm2 save
pm2 startup
```

### Option 2: Systemd
Create a service file `/etc/systemd/system/control-room-backend.service`:

```ini
[Unit]
Description=Nodi Control Room Backend API
After=network.target

[Service]
Environment=NODE_ENV=production
Environment=PORT=3000
Type=simple
User=node
WorkingDirectory=/opt/nodi-growth-office/code/backend
ExecStart=/usr/bin/node src/server.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Enable and start the service:
```bash
sudo systemctl enable control-room-backend
sudo systemctl start control-room-backend
```

## Backup (SQLite)
Since SQLite uses a single file (`db.sqlite`), you can simply create a cron job to back up the file daily:
```bash
0 2 * * * cp /path/to/backend/db.sqlite /path/to/backups/db-$(date +\%F).sqlite
```
