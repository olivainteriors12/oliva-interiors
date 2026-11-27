# Coming Soon page (React + Vite)

## Before launch
1. Save your villa image as `public/images/villa/exterior.png` (exact lowercase name).
   Aim for about 2400px wide and under 500 KB. If your PNG is much larger, compress it
   (for example at squoosh.app) and keep the `.png` format, or export WebP/JPEG and
   change `heroImage` in `site.config.js` to match.
2. Fill in `site.config.js`: brand name, domain, email, Instagram URL.
   Until Instagram is set, that link opens instagram.com.
3. If the villa is cropped badly on phones or desktop, change `heroFocus`
   (`'70% 50%'` keeps more of the right side).
4. Check text readability over your photo. The overlay is in `.hero__shade` in `src/styles.css`.

## Run
Requires Node 20.19+ or 22.12+.

    npm install
    npm run dev       # local preview
    npm run build     # production files in dist/
    npm run preview   # check the production build

## Publish
- Netlify, Vercel or Cloudflare Pages: build command `npm run build`, output folder `dist`.
  Then add your domain in the host's settings and follow its DNS instructions.
- Traditional hosting: upload the contents of `dist/` to the domain's root folder.
  Image paths start with `/`, so the site must sit at the root, not in a subfolder.

Rebuild after any change, including adding the image.
