# Shahbaz & Tehreem: walima invitation

Next.js site. Needs Node 20.9 or newer (`nvm use` picks up `.nvmrc`).

    npm install
    npm run dev

- Names, date, venue and links: `src/lib/invite.ts`. If the date, time or venue changes, also update `public/walima.ics`, `googleCalendarUrl`, and the "21 March" and "5 pm" text in `Palace.tsx` and `Lanterns.tsx`.
- Song: `public/audio/walima.mp3`
- Artwork: `public/images`
- Link preview image: `src/app/opengraph-image.jpg`
