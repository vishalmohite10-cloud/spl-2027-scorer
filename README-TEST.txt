SPL LOGO + MARATHI STADIUM COMMENTARY TEST BUILD

Changes:
- Uses the approved season-neutral SPL logo in the page header, browser icon and Apple/Android shortcut icon assets.
- Keeps the season label as ordinary page text only; no season/year is embedded in the logo artwork.
- Marathi announcement is spoken first at a faster pace. The synthesized stadium-style crowd swell starts only after the spoken announcement finishes, so it no longer masks the Marathi wording.
- Crowd swell is extended to approximately 5.8 seconds.
- Service worker remains the existing network-only version.

LOCAL TEST:
1. Extract the ZIP.
2. Open PowerShell in the extracted folder.
3. Run: py -m http.server 8080
4. Visit: http://localhost:8080
5. Enable sound using the speaker button, then trigger a FOUR, SIX, WICKET or WIN.
6. Keep the server running while testing.

NOTE:
- The browser's installed Marathi speech voice is used where available; Hindi voice is the fallback. Speech voices differ by device.
- The crowd effect is synthesized using Web Audio, not a real crowd recording.
- Do not replace production files until scorer and spectator testing is complete.
