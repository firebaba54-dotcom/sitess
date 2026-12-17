# Project memory

## Product intent & audience

- Prank web app: single-file HTML site ("DESEN AKADEMİ HACK İNDİR") with a big "Hackle" button opening a flow: name text field + "Kaç not almak istiyorsun?" choice (50 / 100 / 150 / 3131), then "Devam" button.
- Flow: form → green/black hacker terminal progress bar with fake status messages → racing 1→99% and stalling → triggers 4 real 400x300 browser popups (window.open) bouncing off screen edges.
- Popups personalized with entered name/grade + a daily joke (10 embedded jokes picked by device date); popup-blocker fallback warning under the 99% screen.
- "Şakayı Durdur" button + ESC close all popups and stop/reset audio instantly.
- Audience: Turkish-speaking users; desktop-first (mobile browsers can't open multiple popups) but mobile layout adapted.

## Brand personality & voice

- Humorous, playful, teasing Turkish tone with retro/arcade-flavored copy ("ŞAKAYI DURDUR", fake hacker status messages).

## Visual design & UX direction

- Existing overall design stays intact; main button opens the form instead of triggering the prank directly.
- Terminal screen: green-on-black hacker aesthetic, mobile-safe, no overflow.
- Stop button: fixed bottom-left, red, bold arcade-style label.
- Added per user demand: more intense "always hacked" feel — fake system-exec lines like SALWIN.EXE / TAHTA_DRIVER.EXE / HACK_CORE.EXE, and intermittent glitch effects on the hack screen.
- Avoid in-page fake popup windows — only real browser popups are used.

## Decisions, constraints & rationale

- Existing design/layout off-limits; prank logic is additive behind the button/form flow.
- Real browser windows (not iframes), fixed 400x300, personalized text injected securely.
- Popups now prepared at "Devam" click and revealed at 99% — avoids popup-blocker timing issues from full-screen/audio requests; content swapped at reveal.
- Popups bounce faster and attempt `focus()` to jump in front of the main tab; "always looks hacked" is an explicit user priority.
- Audio: user-supplied Google Drive file (ID stored only in `.bolt/prompt`, never in memory) is used with priority; a local fallback sound plays if the Drive source fails to load. Loops; starts on Devam / popup trigger; stop resets to start. No audio credentials in memory.
- Orphaned interval cleanup: if a popup is blocked, no bouncing timers are left behind.
- Source extracted from zip to repo root; build and JS syntax checks verified after latest changes.

## Open questions & assumptions

- Assumed single HTML file with inline script.
- Popup-blocker behavior varies by browser; warning copy may not match every browser's dialog. User must grant "Her zaman izin ver".
- Whether the 10-joke pool should expand; bounce-speed tuning across screen sizes unresolved.
- Direct Google Drive streaming may be rate-limited or fail in some contexts; local fallback mitigates but is unconfirmed as desired.