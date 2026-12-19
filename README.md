# StreamOn 1.0.0 – Playback Fixes (GitHub-ready patch)

This repository package contains a targeted web-asset patch for the two playback issues reported in StreamOn 1.0.0.

## Fix scope

1. **Option 1 (IndStream):** explicit provider routing, improved IMDb lookup/error handling, player initialization after configuration, responsive iframe sizing, initialization timeout and postMessage origin checks.
2. **Option 2 (2Embed):** responsive iframe rather than a fixed 640×360 embed, landscape playback page, fullscreen/orientation coordination, and orientation restoration when leaving playback.

## Files to replace in the original Cordova project

Copy these files from `patch/` into the matching locations under the original project's `www/` directory:

| This package | Original project destination |
|---|---|
| `patch/detail.html` | `www/detail.html` |
| `patch/play.html` | `www/play.html` |
| `patch/js/stream.js` | `www/js/stream.js` |
| `patch/js/config.example.js` | Copy to `www/js/config.js` and fill in your own restricted credentials |

The `original_reference/` directory contains corresponding APK-extracted files for comparison. API credentials in these reference copies have been redacted. Do not copy them over the patched files.

## Important limitations

- This is a **web-asset source patch**, not a complete Android Studio/Cordova project and not a rebuilt APK.
- API credentials found in the extracted application have been removed from this GitHub-ready patch. Configure your own values locally using `patch/js/config.example.js`; do not commit `www/js/config.js`.
- The uploaded APK does not provide the original project structure, Gradle/Cordova configuration, signing keys, or complete build environment.
- Option 1 still depends on the third-party host `https://vino332gptk.com`.
- Option 2 still depends on `https://www.2embed.cc`.
- The patch cannot guarantee that third-party providers, movie sources, or streams are online, legal to access, or compatible.
- Runtime playback and device-orientation behavior must be tested on actual devices.

## Required validation before release

- Option 1: valid IMDb ID, invalid ID, provider unavailable, slow network, no network.
- Option 2: portrait playback, fullscreen landscape, exit fullscreen, Android Back.
- Orientation plugin unavailable/disabled: player must fail gracefully.
- Test Android versions supported by the original project, plus at least one target device.
- Inspect browser/WebView console and Android Logcat for errors.

## Security before publishing

Do not commit API keys, signing keys, keystores, passwords, private endpoints, user data, or production credentials. The original APK contained embedded Google/TMDB API credentials. They have been removed from this patch; assume exposed credentials may be compromised and rotate/restrict them with their providers. Configure local values in `www/js/config.js`, never commit that file, and prefer a backend proxy for production secrets. Add local configuration files and signing material to `.gitignore`.

## GitHub upload

See `docs/GITHUB_STEPS.md` for both GitHub website upload and Git command-line workflows.
