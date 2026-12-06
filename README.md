# Radhamma Birthday Wishes

A small, mobile-first birthday story website. It shows four simple, heartfelt messages about Radhamma’s mother-like care, encouragement, lovingly prepared food and blessings, one at a time, with a Next button and a final birthday wish.

## Add your own illustrations

Place your own Ghibli-inspired illustrations in the `images` folder using these exact names:

- `scene-1.jpg` — Radhamma showing motherly care / a warm loving moment
- `scene-2.jpg` — Radhamma encouraging you / believing in your success
- `scene-3.jpg` — Radhamma preparing your favourite food with love
- `scene-4.jpg` — a happy moment together
- `birthday-final.jpg` — the main photo in the final birthday collage
- `birthday-gallery-2.jpg` — Radhamma's warm smile
- `birthday-gallery-3.jpg` — a picture representing her support
- `birthday-gallery-4.jpg` — a picture representing food made with love
- `birthday-gallery-5.jpg` — a peaceful, happy moment
- `birthday-gallery-6.jpg` — a colourful birthday celebration

The final screen now has a six-photo collage. JPG, PNG, or WebP files are fine. If you use another extension, update the matching image path in `script.js`.

If a photo is not added yet, a decorative pastel placeholder appears in its place. The collage adjusts for mobile screens.

## Preview on your computer

Open `index.html` in a browser. For a local web server, you can also run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new public GitHub repository, for example `radhamma-birthday-wishes`.
2. Upload all files and folders from this project to the repository root. Keep `CNAME` in the root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. In the **Custom domain** field, enter `birthdaywishes.vardhan.shop` and Save. The `CNAME` file is already included in this project. GitHub recommends adding the custom domain in repository settings before creating the DNS record.
6. Add the DNS record at BigRock described below. After DNS has propagated and GitHub has issued the certificate, enable **Enforce HTTPS** in Settings → Pages.

## BigRock DNS record

For the subdomain `birthdaywishes.vardhan.shop`, add:

- Type: `CNAME`
- Host / Name: `birthdaywishes`
- Points to / Value: `vishnuvardhan-cpu.github.io`
- TTL: leave the default

Do not add `https://` or a path in the CNAME target. Keep the CNAME file's domain exactly aligned with the domain configured in GitHub Pages.

Note: the project is configured for the correctly spelled subdomain `birthdaywishes.vardhan.shop`. If you prefer a different spelling, change both the `CNAME` file and the BigRock DNS host to match it exactly.
