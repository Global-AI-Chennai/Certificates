# Certificate Generator

Simple static web page that takes a name, places it on a certificate PNG, and downloads the result as a PNG.

## Files

- `index.html` – main page with name form and hidden canvas.
- `styles.css` – basic styling and Lombardic font registration.
- `script.js` – logic to draw the certificate and trigger download.
- `certificate-template.png` – **your** certificate template image (add this file).
- `Lombardic.ttf` – Lombardic font file (place your font here with this exact name).

## Setup

1. Copy your certificate image into this folder and name it `certificate-template.png`.
2. Copy your Lombardic font file here and name it `Lombardic.ttf`.

> If your font file is `.otf` instead of `.ttf`, update the `@font-face` section in `styles.css` accordingly.

## Run locally

Just open `index.html` in a browser (double-click it or right-click → Open with → your browser).

1. Enter your name.
2. Click **Download Certificate**.
3. A PNG file like `certificate-your_name.png` will be downloaded.

If the name is not exactly where you want it, adjust the `NAME_Y_FACTOR` value in `script.js`:

- Smaller value (e.g. `0.50`, `0.48`) moves the text **up**.
- Larger value (e.g. `0.56`) moves the text **down**.

## Deploy / Host

You can host this on any static hosting (GitHub Pages, Netlify, etc.).

### GitHub Pages quick steps

1. Initialize git in this folder:

```pwsh
cd "C:\Users\LENOVO\Desktop\Certificate"
git init
git add .
git commit -m "Initial certificate app"
```

2. Create a new GitHub repo and push:

```pwsh
git branch -M main
git remote add origin https://github.com/<your-username>/certificate.git
git push -u origin main
```

3. On GitHub: Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/root`.
4. Use the published URL to share your certificate generator.
