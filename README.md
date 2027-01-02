# A birthday film for two

A small interactive birthday film built from family photos, with a shared birthday note and a soundtrack.

**Live site:** https://nazmul-jahid-vaiya.github.io/Birthday/

## What’s inside

- A 10-scene photo film with animated transitions and a progress timeline
- Play, pause, replay, fullscreen, and keyboard navigation
- A memory strip for jumping between scenes
- An expandable birthday letter in English and Bengali

## Run locally

From this folder, run:

```bash
python -m http.server 4173
```

Then open http://localhost:4173/.

## Files

- `index.html` — GitHub Pages entry point
- `Brithday.html` — original page file
- `birthday.css` — responsive layout and visual styling
- `birthday.js` — film scenes and interactions
- `birthday-assets/` — photos and soundtrack used by the film

Google Fonts are loaded from Google Fonts when online. The soundtrack and photos are stored in this repository so the film’s media works on the live site.

No license is provided; public availability does not grant reuse rights.
