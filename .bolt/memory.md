# Project memory

## Product intent & audience

- Prank web app: single-file HTML site ("DESEN AKADEMİ HACK İNDİR") with a big "Hackle" button opening a flow: name text field + "Kaç not almak istiyorsun?" choice (50 / 100 / 150 / 3131), then "Devam" button.
- Flow: form → green/black hacker terminal progress bar with fake status messages → racing 1→99% and stalling → triggers 4 real 400x300 browser popups bouncing off screen edges.
- Popups personalized with entered name/grade + a daily joke (10 embedded jokes picked by device date); popup-blocker fallback warning under the 99% screen.
- "Şakayı Durdur" button + ESC close all popups and stop/reset audio instantly.
- Audience: Turkish-speaking users; desktop-first (mobile browsers can't open multiple popups) but mobile layout adapted.

## Brand personality & voice

- Humorous, playful, teasing Turkish tone with retro/arcade-flavored copy ("ŞAKAYI DURDUR", fake hacker status messages).
- Explicit user priority: "absürt şeyler yapsın, tam virüs havası" — the hack screen must feel chaotic and over-the-top, not plain/minimal.

## Visual design & UX direction

- Existing overall design stays intact; main button opens the form instead of triggering the prank directly.
- Terminal screen: green-on-black hacker aesthetic, mobile-safe, no overflow.
- Stop button: fixed bottom-left, red, bold arcade-style label.
- Virus-screen intensity: fake system-exec lines (SALWIN.EXE, TAHTA_DRIVER.EXE, HACK_CORE.EXE), frequent fake warnings, dense/intermittent glitch effects, absurd virus-style text — plain look is rejected by the user.
- Avoid in-page fake popup windows — only real browser popups are used.
- User-supplied photo is displayed as part of the prank visuals (path in `.bolt/prompt`, not in memory).

## Decisions, constraints & rationale

- Existing design/layout off-limits; prank logic is additive behind the button/form flow.
- Real browser windows (not iframes), fixed 400x300, personalized text injected securely.
- Popups prepared at "Devam" click and revealed at 99% — avoids popup-blocker timing issues; content swapped at reveal.
- Popup movement: fast bounce, `resizeTo`, `moveTo` and regular `focus()` to jump in front of the main tab. Known limitation: if the browser opens a tab instead of a window, the OS prevents repositioning — bounce may not work there.
- Audio: user-supplied Google Drive file (ID stored only in `.bolt/prompt`) plays with priority; seven local effect sounds (`ses1`–`ses7`) play in rotation as layered effect audio; a fallback plays if the Drive source fails. Loops; starts on Devam / popup trigger; stop resets to start. No audio credentials in memory.
- Robustness fix: `e.key.toLowerCase()` crashed when `key` was empty in some browser events — now guarded; keep similar defensive checks for key/interval handlers.
- Orphaned interval cleanup: if a popup is blocked, no bouncing timers are left behind.
- Source extracted from zip to repo root; build and JS syntax checks verified after latest changes.

## Open questions & assumptions

- Assumed single HTML file with inline script.
- Popup-blocker behavior varies by browser; user must grant "Her zaman izin ver". Tab-vs-window behavior limits bounce/focus.
- Whether the 10-joke pool should expand; bounce-speed tuning across screen sizes unresolved.
- Direct Google Drive streaming may be rate-limited or fail; local fallback mitigates but is unconfirmed as desired.