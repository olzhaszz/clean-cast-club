# Deploy Clean Cast Club to GitHub Pages

## Option A: root GitHub domain
Use this if you want the site at:
`https://YOURUSERNAME.github.io/`

Create a GitHub repo named exactly:
`YOURUSERNAME.github.io`

## Option B: project GitHub domain
Use this if you want the site at:
`https://YOURUSERNAME.github.io/clean-cast-club/`

Create a GitHub repo named:
`clean-cast-club`

## Commands

```bash
cd clean-cast-club
git init
git add .
git commit -m "Launch Clean Cast Club site"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/REPOSITORY_NAME.git
git push -u origin main
```

Then on GitHub:
1. Open your repository.
2. Go to Settings > Pages.
3. Under Build and deployment, set Source to GitHub Actions.
4. Open the Actions tab and wait for Deploy to GitHub Pages to finish.

The workflow is already included at `.github/workflows/deploy.yml`.
