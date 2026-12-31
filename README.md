# mfaisalfaiz.com — static recreation

A faithful static recreation of [mfaisalfaiz.com](https://mfaisalfaiz.com), the
portfolio of **M. Faisal Fiaz** (Faisal Digital Hub, Lahore), built on
**2026-12-31** from the live site.

## Why this exists

The live site is a Next.js build and its original source code was not
available (Vercel project files could not be accessed), so the site was
recreated from what is publicly visible on the live pages: same content,
same cream / teal / maroon editorial design, same links. This is a clean,
editable static version — plain HTML, CSS and a little JavaScript, no build
step and no dependencies.

**The live site and its domain are untouched by this repository.** Nothing
here deploys anywhere by itself; it is just source code in a repo.

## Structure

```
index.html          Homepage
archive/index.html  /archive — Top 15 live builds
styles.css          Shared styles
script.js           Mobile nav, marquee pause, WhatsApp briefing form, footer year
icon.svg            Site icon (from the live site)
robots.txt
sitemap.xml
vercel.json         cleanUrls, in case it is ever deployed to Vercel later
```

## Run locally

Any static file server works, for example:

```bash
cd mfaisalfaiz-site
python3 -m http.server 8000
# then open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Portrait image

The hero portrait is referenced from the live site
(`https://mfaisalfaiz.com/portrait-chest.png`) because binary files could not
be pushed through the GitHub connector used to create this repo. To
self-host it, save the image as `portrait-chest.png` in this folder and
change the `<img src>` in `index.html` to `portrait-chest.png`.

## Notes

- The briefing form does not submit anywhere — it opens WhatsApp with a
  prefilled message, exactly like the live site.
- Store links point at the live Vercel deployments listed on the site.
- Content (store names, product counts, stats) matches the live site as of
  2026-12-31; update the numbers in `index.html` and `archive/index.html`
  as the record grows.
