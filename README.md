# Harbor landing page (Next.js + Docker)

## Run locally
    npm install
    npm run dev            # http://localhost:3000

## Run with Docker
    docker build -t landing-page .
    docker run -p 3000:3000 landing-page

## Deploy to AWS EC2 (Ubuntu 24.04)
1. Launch a t3.small, open ports 22 (your IP), 80 and 443; attach an Elastic IP.
2. SSH in and install Docker:
       curl -fsSL https://get.docker.com | sudo sh
       sudo usermod -aG docker ubuntu   # log out and back in
3. Clone this repo into ~/landing-page.
4. Point your domain's A records (@ and www) to the Elastic IP.
5. Edit `Caddyfile` with your domain, then run:
       docker compose -f docker-compose.prod.yml up -d --build
6. Visit https://yourdomain.com

No domain yet? Skip Caddy and run:
       docker build -t landing-page . && docker run -d --restart unless-stopped -p 80:3000 landing-page

## Auto-deploy (optional)
Add repo secrets `EC2_HOST` (Elastic IP) and `EC2_SSH_KEY` (contents of your .pem).
Every push to `main` then redeploys via .github/workflows/deploy.yml.

## Customize
- Text and sections: app/page.tsx
- Colors and fonts: app/globals.css (variables at the top) and app/layout.tsx
- Page title and description: app/layout.tsx
- Contact email: search for hello@yourdomain.com
