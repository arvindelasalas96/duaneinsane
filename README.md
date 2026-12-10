# duaneinsane.com

Static site for Duaneinsane. No build step.

- `index.html` page shell and the hidden Netlify booking form
- `css/site.css` all styling (desktop stage plus phone layout)
- `js/content.js` all content: dates, booked nights, edits, reels, brands, links
- `js/site.js` behaviour: menu, transitions, sound, booking flow, routing
- `media/` photos, reels, edits, posters, press shots, press kit pages

## Updating content
Edit `js/content.js`. Booked nights go in `bookedDates` as `YYYY-MM-DD`.

## Hosting
Deploy the repo root on Netlify. `netlify.toml` sends every path to `index.html`.
Booking offers arrive under Forms > booking in the Netlify dashboard. Add an email notification there to forward them to the booking inbox.
