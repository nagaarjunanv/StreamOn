# Reconstruction notes

Recovered directly from the supplied APK:
- `assets/www/**` web application assets
- Cordova plugin metadata and JavaScript bridge assets
- App package ID `io.cordova.hellocordova`
- App name `StreamOn`, version `1.0.0`
- Plugin versions: device 3.0.0, fullscreen 1.3.0, screen-orientation 3.0.4, es6-promise-plugin 4.2.2

Recreated because the APK does not include the original source project:
- Cordova `config.xml`
- npm `package.json`
- Android platform version selection
- GitHub Actions build workflow

Security: API keys embedded in the APK have been removed from the reconstructed source. Use GitHub Actions repository secrets. Existing exposed keys should be rotated/restricted at their providers.
