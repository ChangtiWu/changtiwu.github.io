# Changti Wu · Academic Homepage

This static academic homepage is configured for `https://changtiwu.github.io/`. It uses plain HTML, CSS, and JavaScript and requires no build step.

## Local preview

Open `index.html` in a browser. To preview over HTTP from this directory, run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/`. Press Ctrl+C to stop the server.

## Updating the homepage

- Edit `index.html` to update the biography, experience, news, publications, and honors.
- Apply `data-highlight` to a publication’s list item to include it in the default Highlights view.
- Use each publication’s `id` for links from News. All papers are visible when JavaScript is disabled.
- Edit `style.css` to adjust the layout and typography.

## GitHub Pages

When ready to publish, place these files in the root of the `ChangtiWu/changtiwu.github.io` repository. In **Settings → Pages**, choose **Deploy from a branch**, then select the branch containing these files and **/(root)**. The `.nojekyll` file enables direct static publishing. The default `github.io` address requires no custom-domain file.
