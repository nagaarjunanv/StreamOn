# StreamOn Android – reconstructed build project

This repository is reconstructed from the packaged files in the supplied `StreamOn 1.0.0.apk`. It includes the recovered Cordova web assets, a recreated Cordova project configuration, the Option 1 / Option 2 playback patch, and a GitHub Actions workflow that builds a debug APK.

## Build APK on GitHub

1. Push the contents of this repository to the `main` branch of your GitHub repository.
2. Open **Actions** and select **Build StreamOn Android APK**. The workflow also runs automatically after pushes to `main`.
3. Wait for the workflow to complete successfully.
4. Open the completed workflow run and download **StreamOn-debug-apk** under **Artifacts**. The APK inside is `app-debug.apk`.

## App configuration

The TMDB API key is used by the catalogue and movie detail screens. Option 1 / Option 2 also use the TMDB external-ID lookup. For a functional build, add these repository secrets under **Settings → Secrets and variables → Actions → New repository secret**:

- `TMDB_API_KEY` – TMDB API key
- `GOOGLE_SHEETS_API_KEY` – optional; used by the optional Google Sheets source lookup
- `SHEET_ID` – optional; Google Sheets spreadsheet ID

The workflow writes these values to `www/js/config.js` during the build. That file is ignored by Git and is not committed. If `TMDB_API_KEY` is missing, the APK can still compile, but catalogue and IMDb lookup requests will not work correctly.

## Reconstructed project details

- App ID recovered from the APK: `io.cordova.hellocordova`
- App display name: `StreamOn`
- Reconstructed app version: `1.0.1`
- Cordova CLI: `12.0.0`
- Cordova Android platform: `12.0.1`
- Recovered plugins: Device 3.0.0, Fullscreen 1.3.0, Screen Orientation 3.0.4, ES6 Promise 4.2.2

The original APK did not contain the original Gradle project, source build scripts, signing key, or original project metadata. `config.xml`, `package.json`, and the CI build configuration have therefore been recreated. This is a reconstructed build, not the original developer's exact source project.

## Playback behavior and limitations

- Option 1 uses the recovered IndStream integration and its third-party host.
- Option 2 uses the recovered 2Embed integration and its third-party host.
- The playback page requests landscape orientation and uses a responsive 16:9 player viewport.
- The app cannot force a cross-origin provider to transform a portrait source video into a true 16:9 landscape video. The provider controls its own player and stream.
- Third-party streaming endpoints may be unavailable or changed independently of this app. A successful APK build does not prove that a provider will serve a playable stream.

## Validation status

JavaScript syntax and package structure can be checked locally, but the GitHub Actions build must run to verify Android compilation. Real playback, orientation behavior, and install/upgrade behavior require testing on a physical Android device. The debug APK is signed with a debug key and will not update an APK signed with a different certificate; uninstall the previous app first if Android rejects the install as a signature mismatch.
