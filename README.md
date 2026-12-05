# 7 Days Result Bootcamp — Landing Page (React + Vite)

## Change settings
Everything you'd normally change is in `src/config.js`:
video ID, unlock time (REVEAL_AT, in seconds), WhatsApp number and message,
your name, your photo, and real testimonials.

## Run it on your computer
    npm install
    npm run dev          # opens a local preview

Add `#preview` to the address to see the unlocked WhatsApp button without watching.

## Put it online
    npm run build        # creates the dist/ folder

Upload the CONTENTS of `dist/` to your hosting (cPanel public_html, Netlify, Vercel, etc).
A ready-built `dist/` is already included in this zip with the current settings.
If you change config.js, run `npm run build` again and re-upload.

## Files
- src/config.js            settings
- src/useVideoUnlock.js    YouTube tracking + unlock logic (anti-skip, remembers progress)
- src/components/          page sections
- src/index.css            all styles
# 7DRB-lead-page
# 7DRB-lead-page
