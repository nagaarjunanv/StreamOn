# StreamOn 1.0.0 – Playback Fix Patch

This patch contains targeted replacements for the APK's packaged web assets.

## Files
- `assets/www/detail.html`
  - Option 1 now passes an explicit `provider=indstream` route.
  - Option 2 now passes an explicit `provider=2embed` route rather than injecting a fixed 640x360 iframe string.
  - Option buttons are bound once.
  - Manual providers remain available if the optional Google Sheets lookup fails.
  - TMDB external-ID lookup checks HTTP status and missing IMDb IDs.

- `assets/www/play.html`
  - Rebuilt as a responsive player page.
  - Loads `cordova.js` so Cordova plugins can initialize on this page.
  - Supports legacy `?iframe=` configuration, plus explicit provider routes.
  - Uses an HTTPS-only iframe parser for legacy configured iframe markup.
  - Locks the playback page to landscape for either provider, adds a dedicated fullscreen control, and calls the installed screen-orientation plugin. Orientation is restored when leaving the playback page.
  - Uses immersive mode when available and restores orientation on exit.
  - Handles fullscreen events and provider initialization status.

- `assets/www/js/stream.js`
  - Initializes the IndStream iframe only after valid configuration exists.
  - Uses responsive dimensions rather than invalid JavaScript `100vw`/`100vh` values.
  - Adds iframe permissions and a 20-second provider initialization timeout.
  - Validates postMessage origin and message shape.

## Apply
Replace the matching files in the unpacked Cordova project's `www` directory:
- `www/detail.html`
- `www/play.html`
- `www/js/stream.js`

Then rebuild using the original Cordova/Android project and signing configuration.

## Important
This is a **web-asset source patch**, not a rebuilt APK. The uploaded APK does not include its original complete Cordova project/Gradle wrapper/signing setup.

Option 1 still relies on the third-party host `https://vino332gptk.com`; this patch fixes the local initialization defects but cannot guarantee that the provider server or its movie streams are online or compatible.

Option 2 still relies on `https://www.2embed.cc`; it is a third-party embedded provider. The patch makes the iframe responsive and adds orientation/fullscreen coordination, but cannot fix provider-side playback failures.

The APK should be rebuilt and tested on a physical Android device. Required tests:
1. Option 1 with a valid IMDb ID, provider online and offline.
2. Option 2 playback in portrait.
3. Option 2 fullscreen from portrait; verify device rotates to landscape and video fills landscape viewport.
4. Exit fullscreen; verify previous orientation is restored.
5. Press Android Back during playback.
6. Deny/disable orientation support and verify player remains usable.
7. Test Android 10 through Android 15/16 and at least one Android TV device if supported.
