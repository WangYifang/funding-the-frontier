# Funding the Frontier — project page

Project page for the paper **"Visualising the impacts of science and science funding with Funding the Frontier"** (Nature Human Behaviour).

The live system is at https://fundingthefrontier.com.

## Develop

```bash
npm install
npm start
```

## Edit content

All text, links and authors live in the constants at the top of `src/App.tsx`
(`PAPER_URL`, `REPO_URL`, `MEDIA`, …). Leave a link empty and its button is hidden.

## Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the site and publishes `build/` to the `gh-pages` branch of this repository.
