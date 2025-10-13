# Garlologix — Single Page Site

Simple static website for Garlologix, built with plain HTML/CSS/JS (no external dependencies). Suitable for GitHub Pages hosting.

## Local preview

Open `index.html` directly in a browser, or serve locally:

```
python3 -m http.server 3000
# then visit http://localhost:3000
```

## Deploy to GitHub Pages

1. Commit these files to the default branch (often `main`).
2. In your GitHub repo, go to Settings → Pages.
3. Set Source to "Deploy from a branch" and choose the default branch, folder `/ (root)`.
4. Save. Your site will be available at the URL shown by GitHub.

## Customisation

- Company/contact email: update the `mailto:` link in `index.html` (#L232).
- Colors and spacing: edit CSS variables at the top of `styles.css`.
- Navigation items and sections: adjust anchors and headings in `index.html`.

