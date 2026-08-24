# ZakiPortfolio

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-tgvekinb)

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Publish on GitHub Pages

1. Create a GitHub repository named `portfolio` (or use another name).
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Connect this folder to the repository and push the `main` branch:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git add .
git commit -m "Deploy portfolio to GitHub Pages"
git push -u origin main
```

GitHub will build and publish the site using the workflow in `.github/workflows/deploy.yml`. For a repository named `portfolio`, the site URL will be:

`https://YOUR-USERNAME.github.io/portfolio/`

Every later push to `main` redeploys the site automatically.
