# Nony Aesthetic Clinic — Website Preview

A production-ready **demo preview** for **Nony Aesthetic Clinic** (`@nonyaestheticclinic`) — a premium
aesthetic & skincare clinic in **Port Harcourt, Rivers State**.

The site is built to do one job well: **turn promo / ad / Instagram traffic into real consultation
bookings** — landing every request in one place (WhatsApp) instead of scattered DMs.

It is a **static site** (HTML + CSS + vanilla JS) — no build step, no dependencies, mobile-first and fast.

---

## 🚀 Run it locally

From the project folder, start any static server:

```bash
# Option A — Python (already installed on most machines)
python -m http.server 8123
# then open  http://localhost:8123/

# Option B — Node (if you have it)
npx serve .
# or
npx http-server -p 8123
```

> Tip: the hero/gallery videos only autoplay over `http://` (a real server) — opening `index.html`
> directly with `file://` may block them. Always use one of the commands above.

## 🏗️ Build

There is **no build step** — what you see is what ships. To deploy, just upload the whole folder
(or push to GitHub Pages / Netlify / Vercel — drag-and-drop works).

The suggested public route/slug is **`/nony-aesthetic-clinic`**.

---

## ✏️ What to edit before launch (all easy)

| What | Where |
|------|-------|
| **WhatsApp number** (powers every "Chat"/booking button) | `js/main.js` → `WHATSAPP_NUMBER` (top of file, intl format, digits only, e.g. `2348030000000`) |
| **Phone number** | `index.html` — search `+2348000000000` (top bar, location card, footer) + the JSON-LD `telephone` |
| **Address & Google Map** | `index.html` → `#location` section (replace the address text and the `<iframe src=...>` `q=` value) |
| **Opening hours** | `index.html` → `#location` (`.hours-row`) and top bar |
| **Treatment names & prices** | `index.html` → `#treatments` (the `.treat` cards) and the booking step-1 `.option-tile`s |
| **Doctor / therapist names & bios** | add to the "Why Us" / Promise sections as needed |
| **HMO details & packages** | the last FAQ item is reserved for this — drop in your HMO partners & packages |
| **Reviews** | `index.html` → `#reviews` (swap in real Google/IG testimonials) |
| **SEO title / meta / social image** | `<head>` of `index.html` (+ update `og:image` and the `canonical` URL) |
| **Instagram / socials** | search `nonyaestheticclinic` in `index.html` |

### 🎨 Brand colours
The palette is derived from the Nony logo (black script + grey wordmark) and reinterpreted as a
premium skincare brand: **warm charcoal ink + champagne gold + ivory/blush**.
Retune everything from the CSS variables at the **top of `css/style.css`** (`:root`) — e.g. `--gold`,
`--ink`, `--ivory`. Send any final brand corrections and we'll match them exactly.

---

## 🖼️ Replacing logo & media

All media lives in **`assets/`** with clean, space-free filenames (important so links and the
mobile swipe galleries never break):

```
assets/
├── logo/
│   └── nony-logo.jpg            ← header + footer logo (shown bold on a white chip)
├── images/
│   └── skin-tip-1.jpg … skin-tip-5.jpg   ← "Skin Education" swipe cards
└── videos/
    ├── fresh-glow.mp4           ← hero background + a gallery reel
    ├── facial-maintenance.mp4   ← "Why us" split video
    ├── before-after-facial.mp4  ← gallery reel
    ├── progress-2weeks.mp4      ← gallery reel
    └── skin-reacts.mp4          ← gallery reel
```

**To replace anything:** drop your new file into the right folder and either
(a) keep the same filename, or (b) update the matching `src="assets/..."` in `index.html`.

> ⚠️ Keep filenames **without spaces or special characters** (use `-` instead). Spaces break image/video
> links in some browsers and on most static hosts.

- **Logo:** for the crispest result, supply a transparent **PNG/SVG**. The header/footer place it on a
  white chip so the black logo stays **bold and visible** on any background.
- **Before/after photos:** to use still images instead of videos in the Results gallery, swap the
  `<video>` for an `<img>` inside the `.reel` blocks.

---

## 📱 Notes

- **Mobile-first & 100% responsive** — laid out for phones first, then enhanced for tablet/desktop.
- **Horizontal swipe galleries** (results, reviews, tips) use scroll-snap and tap-to-play videos.
- **Booking flow → WhatsApp:** the 4-step booking form opens WhatsApp with the request pre-filled,
  so every lead arrives in one inbox.
- The booking form and CTAs are front-end only (demo). For automated email/SMS confirmations or a real
  calendar, connect a backend or a tool like Calendly/WhatsApp Business API.

---

*This is a preview crafted for review. Content, prices, photos and contact details are placeholders,
ready for the clinic to own and customise.*
