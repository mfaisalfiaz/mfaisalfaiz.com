# Live source changes — mfaisalfaiz.com

The live website mfaisalfaiz.com runs on Vercel and is not connected to
GitHub, so live changes do not reach this repo automatically.

Per M. Faisal Fiaz's rule (2027-01-02), every change deployed to the live
website is also pushed here, under `live-source/`, in the same task.

## 2027-01-02 — Particle name animation (V1)
- `app/components/NameParticles.js` — hero name formed by particles:
  "M. Faisal" Playfair Display italic 800 teal, "Fiaz" Great Vibes maroon,
  assemble on load, pointer/finger scatter + reform, idle shimmer.
- `app/page.js` — hero h1 replaced with `<NameParticles />` (sr-only h1 kept).
- `app/store-fix.css` — Playfair italic 800 font import + particle CSS appended.

### Rolled back same evening (2027-01-02)
The particle name overlapped content below the hero on the live site.
Faisal ordered it stopped and restored as before; production was rolled
back to the previous deployment. The live site does NOT currently run
the particle name. Files here are kept as a record only.
