# Project memory

## Product intent & audience

- Prank web app: single-file HTML site ("DESEN AKADEMİ HACK İNDİR") with a big "Hackle" button that now opens a flow: name text field + "Kaç not almak istiyorsun?" choice limited to 50 / 100 / 150 / 3131, then a "Devam" button.
- Flow: form → hacker-themed green/black terminal progress bar with fake status messages ("Sisteme sızılıyor...", "Notlar güncelleniyor..."), racing 1→99% and stalling at 99% → auto-triggers 4 real 400x300 browser popups (window.open) bouncing off desktop edges (screen.availWidth/availHeight via setInterval + moveTo/moveBy).
- Popup content is personalized with the user-entered name/grade ("[İsim] için [Not] notu yüklenemedi, yakalandın!") plus a daily joke (10 embedded jokes picked by device date).
- If popups blocked: humorous warning under the 99% screen telling user to use "Her zaman izin ver".
- "Şakayı Durdur" button + ESC key close all popups (window.close()) and stop/reset audio instantly.
- Background music: external Google Drive MP3 (stored by file ID reference only; ID kept in `.bolt/prompt`), streamed via direct download format on google.com URL, loops, starts on "Devam" click / at 99% popup trigger.
- Audience: Turkish-speaking users; prank is desktop-first (mobile browsers mostly can't open multiple popups), but mobile layout is adapted.

## Brand personality & voice

- Humorous, playful, teasing Turkish tone with retro/arcade-flavored copy ("ŞAKAYI DURDUR", fake hacker status messages).

## Visual design & UX direction

- Site's overall existing design stays intact; the main button now opens the form instead of triggering the prank directly.
- Terminal/progress screen: green-on-black hacker aesthetic, fits mobile without overflow.
- Stop button: fixed bottom-left, red, bold arcade-style label.
- Popup-blocker warning styled as retro dialog, positioned within the 99% screen (old unused alert layer removed).
- A photo asset was replaced per user request; service cache updated to the new image.
- Avoid in-page fake popup windows — only real browser popups are used.

## Decisions, constraints & rationale

- Existing design/layout is off-limits; prank logic is additive, behind button/form flow.
- Real browser windows (not iframes), fixed 400x300; personalization text injected securely into window content.
- Google Drive audio: source built from the file ID (ID itself kept in `.bolt/prompt`, not in memory), looped; stop on button/ESC resets it to start.
- Project source was extracted from a zip to repo root; build and JS syntax checks verified successful after the flow update.

## Open questions & assumptions

- Assumed the site is a single HTML file with inline script.
- Popup-blocker behavior varies by browser; warning copy may not match every browser's actual dialog.
- Unresolved: whether the 10-joke pool should expand; whether bounce speed needs tuning for different screen sizes.
- Direct Google Drive streaming may be rate-limited or fail in some browsers/embedded contexts (no fallback confirmed).