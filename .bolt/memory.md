# Project memory

## Product intent & audience

- Prank/joke web app: an existing single-file HTML site ("DESEN AKADEMİ HACK İNDİR" site) with a button that triggers a desktop prank.
- Prank features (button-triggered only): 4 real 400x300 browser popups (window.open) that bounce off desktop screen edges (screen.availWidth/availHeight) via setInterval + moveTo/moveBy; a daily-changing joke message (10 embedded jokes, picked by device date); a playful warning if popups are blocked instructing "Her zaman izin ver"; a "Şakayı Durdur" button + ESC key that closes all popups via window.close().
- Audience: Turkish-speaking users; prank best experienced on desktop (mobile browsers mostly don't support multiple popups).

## Brand personality & voice

- Humorous, playful, teasing Turkish tone; retro/arcade-flavored copy for the popup-blocker warning and stop button ("ŞAKAYI DURDUR").

## Visual design & UX direction

- Existing site design and main button must remain untouched — prank features are strictly additive and triggered only by the button click.
- Stop button: fixed bottom-left, red, bold arcade-style label.
- Popup-blocker alert styled as a retro dialog box.
- Constraint: don't restructure the legacy single-file HTML layout; extend its script only.

## Decisions, constraints & rationale

- Existing design and button are explicitly off-limits; all new logic lives behind the button click handler.
- Real browser windows used (not iframes) per user requirement; window sizes fixed at 400x300.
- Project source was extracted from a zip and moved to the repo root; build verified successful.

## Open questions & assumptions

- Assumed the site's core is a single HTML file with inline script.
- Popup-blocker behavior varies by browser; the "allow" instructions may not appear identically everywhere.
- No answer yet on whether joke pool (10 messages) should expand or bounce behavior needs tuning on different screen sizes.