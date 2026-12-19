# GitHub steps – StreamOn 1.0.0 playback patch

## A. Create a repository on GitHub (browser method)

1. Sign in to https://github.com.
2. Select **New repository**.
3. Repository name: `StreamOn-Playback-Fixes` (or another name you prefer).
4. Choose **Private** initially, especially while reviewing credentials and third-party endpoints.
5. Select **Add a README file** only if you are creating an empty repository without uploading this package's README; otherwise leave it unchecked to avoid a README conflict.
6. Create the repository.
7. Open the repository and choose **Add file → Upload files**.
8. Extract this ZIP on your computer.
9. Upload the contents inside `StreamOn_1.0.0_GitHub_Ready/` (not the enclosing folder itself).
10. Add commit message: `Add StreamOn 1.0.0 playback fix patch`.
11. Select **Commit changes**.

## B. Git command-line method

Install Git, extract this ZIP, then open a terminal in the extracted `StreamOn_1.0.0_GitHub_Ready` folder.

```bash
git init
git add README.md README_PATCH.md patch/ original_reference/ docs/
git commit -m "Add StreamOn 1.0.0 playback fix patch"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/StreamOn-Playback-Fixes.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the repository URL GitHub gives you. GitHub may ask you to authenticate using a browser or a Personal Access Token; do not put a token in the command or commit it to the repository.

## C. Apply the patch to the actual application source

1. Obtain the original Cordova project (the folder containing `config.xml`, `www/`, and usually `package.json`).
2. Create a separate working branch before changing anything:

```bash
git checkout -b fix/playback-option1-option2
```

3. Back up the original files.
4. Copy `patch/detail.html` to `www/detail.html`.
5. Copy `patch/play.html` to `www/play.html`.
6. Copy `patch/js/stream.js` to `www/js/stream.js`.
7. Review the changes and check the required Cordova plugins are declared in the original project, especially the screen-orientation plugin.
8. Build using the original project's documented Cordova/Android build process and compatible tool versions.
9. Test both providers on a physical device before merging.
10. Commit only the reviewed source changes; keep signing credentials and production secrets out of Git.

## D. Suggested `.gitignore`

Merge these entries into the original project's `.gitignore` as appropriate:

```gitignore
# Local secrets and signing material
*.jks
*.keystore
key.properties
www/js/config.js
.env
.env.*
!.env.example

# Local build outputs
.gradle/
build/
platforms/android/.gradle/
platforms/android/app/build/
node_modules/
```

Do not blindly ignore generated Cordova platform files if the project intentionally tracks them; follow the original project's repository policy.

## E. What to share for the next review

Share the GitHub repository URL or upload a ZIP of the **complete original Cordova project** (excluding signing keys and secrets). The APK by itself is insufficient to recreate the exact original build setup. Include build logs and Logcat output from failed playback tests where possible.
