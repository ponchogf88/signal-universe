# SignalAgent — how the career agent fills the universe

## What the editor agent does

For each vacancy:

1. Score job + pick track  
2. Write **cover letter** (honest, profile-only facts)  
3. Optionally re-order / emphasize Path + Skills for that JD  
4. Inject into the universe via **one** of these hooks  

## Hook A (easiest): file drop

Write:

`brand/experience/universe/application.json`

```json
{
  "company": "NVIDIA",
  "role": "Senior AI Workflow Engineer",
  "url": "https://…",
  "greeting": "Dear Hiring Team,",
  "paragraphs": [
    "Paragraph 1…",
    "Paragraph 2…",
    "Paragraph 3…"
  ],
  "closing": "Best regards,",
  "signoff": "Jesús Alfonso Gutiérrez Flores",
  "contactLine": "Monterrey / Remote · jesus.alfonso@gutierrezconsultores.net · wa.me/8140050088"
}
```

Page loads it automatically → **Planet COVER** updates.

Example file: `application.example.json`

## Hook B: runtime API (browser / puppeteer / agent)

```js
// Cover letter only
window.SignalAgent.setApplication({
  company: "…",
  role: "…",
  url: "…",
  greeting: "Dear Hiring Team,",
  paragraphs: ["…", "…"],
  closing: "Best regards,",
  signoff: "Jesús Alfonso Gutiérrez Flores",
  contactLine: "…"
});

// Optional CV emphasis (same shape as content.js branches)
window.SignalAgent.patchCV({
  identity: { tagline: "…" },
  // path / skills only if needed — keep honest
});

// Read back
window.SignalAgent.getApplication();
window.SignalAgent.getCV();
window.SignalAgent.coverLetterSchema;
```

## Hook C: CLI apply pipeline

```bash
python cli.py apply career -t "$(pbpaste)" --url "https://…"
```

`core/pipeline.py` writes `application.json` from the generated cover letter section when possible.

## Planet map (stable)

| sec | Planet | Agent? |
|-----|--------|--------|
| 0 | Intro card (only at scroll top) | no |
| -1 | Pure universe (no card) | no |
| **1** | **COVER LETTER** | **yes** |
| 2–7 | Identity → Skills | optional emphasis |
| 8 | Sun / Contact | no |
| 9 | Beyond | no |

## Rules

- Never invent employers, degrees, or metrics  
- Prefer **paragraphs 3–5** for cover letter  
- CV body lives in `content.js` / `SIGNAL_CV` — agent edits cover first  
