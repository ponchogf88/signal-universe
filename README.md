# SIGNAL UNIVERSE

Scroll-driven 3D galactic CV — glass orbs, dual-stream chat panels, Web Audio, and a cinematic path from cover letter to the sun.

**Live:** [https://signal-universe.lic-jagf87.workers.dev](https://signal-universe.lic-jagf87.workers.dev)

---

## Open locally

Textures and video need HTTP (not `file://`):

```bash
cd brand/experience/universe   # or this repo root
python3 -m http.server 8766
# → http://127.0.0.1:8766/
```

## Stack

- **Three.js** — continuous WebGL scene (stars, glass orbs, sun, fog)
- **Custom glass shader** — tint-driven nebula interiors + fresnel rim
- **Scroll path** — hold points per planet / moon
- **Web Audio** — lasers, keys, tech ticks, sun warnings, finale
- **Static content** — `content.js` + optional `application.json` (cover letter target)

## Journey

| # | World | Content |
|---|--------|---------|
| 1 | Cover | Dual-panel cover letter + logo |
| 2 | Identity | Name matrix, 3D lab body, stats |
| 3 | Mind | How I Think — 7 neural paths |
| 4 | Stack | Knowledge Control matrix rain |
| 5 | Path | Shipped systems (+ moon: experience) |
| 6 | Edu | Degrees / plates (+ moon) |
| 7 | Abilities | Skill bars (+ moon: Behavior) |
| 8 | Sun | Contact dashboard + GAME OVER |

## Deploy (Cloudflare Workers)

```bash
npx wrangler deploy
```

Config: `wrangler.toml` · project name: `signal-universe`

## Personalize

| File | Role |
|------|------|
| `content.js` | CV copy, systems, skills, contact |
| `application.json` | Cover letter (company / role / paragraphs) |
| `assets/` | Logos, videos, sun textures |

Copy `application.example.json` → `application.json` for a new target.

## Notes

- Scroll / wheel unlocks audio (browser autoplay policy).
- Large unused screen recordings (`.mov`) are gitignored; the live site uses the optimized mp4s.
- Author: **Jesús Alfonso Gutiérrez Flores** · Monterrey, MX
