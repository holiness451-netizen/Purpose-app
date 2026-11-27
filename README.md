# PURPOSE

A guided purpose-discovery app in English and Kiswahili. The user answers one question per clue across the book's 15 clue categories, adds one best-fit tag per question, and the app finds repeating patterns, forms clusters, tests them and plans a 30-day experiment.

Built with React 18, Vite 5 and Capacitor 6 (Android). All data stays on the device (localStorage).

## What you need

- Node.js 18 or newer
- JDK 17
- Android Studio (includes the Android SDK). Set `ANDROID_HOME` if Android Studio does not do it for you.

## Run it in a browser

```bash
npm install
npm run dev
```

Open the address Vite prints (http://localhost:5173). Use a phone-sized window.

## Build the Android APK

```bash
npm install
npm run build              # builds the web app into dist/
npm run android:add        # creates the android/ project (first time only)
npm run android:assets     # generates launcher icons and splash screens from resources/
npm run android:sync       # rebuilds the web app and copies it into android/
npm run android:open       # opens Android Studio
```

In Android Studio choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**. The debug APK is written to:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

Or from the command line (macOS and Linux):

```bash
npm run android:debug
```

On Windows run `npm run android:sync`, then `cd android` and `gradlew.bat assembleDebug`.

Copy the APK to a phone and open it. Android will ask you to allow installs from your file manager or browser.

### Release build for the Play Store

1. In Android Studio choose **Build > Generate Signed Bundle / APK**.
2. Create a keystore and keep it, and its passwords, somewhere safe. You cannot update the app without it.
3. Choose **Android App Bundle** for the Play Store, or **APK** to share directly.

Before publishing, change the app ID in `capacitor.config.json` (`com.purpose.app`) to one you own, and do this before you run `npm run android:add`. Changing it afterwards means editing the files in `android/` as well.

## The AI companion

The Companion tab needs a small server so the Anthropic API key never ships inside the APK. Without one, the app still works: the Companion shows reflection prompts instead and says so.

To switch it on:

```bash
ANTHROPIC_API_KEY=your-key node server/companion-proxy.js
```

Host that script somewhere with HTTPS, then build the app with the address:

```bash
cp .env.example .env
# edit .env:  VITE_COMPANION_URL=https://your-host/companion
npm run android:sync
```

The proxy limits request size and the number of requests per hour, and only accepts requests from the origins listed in `ALLOWED_ORIGINS` (the Android app uses `https://localhost`). Do not publish the app with the companion on until it has passed the safety review described in the specification.

## Languages

English and Kiswahili. The user picks on the first screen and can change it in the Me tab. All Kiswahili text is a draft and needs review by a native speaker before real users see it. The text lives in two places:

- `src/i18n.js`: interface strings. The English string is the key and the Kiswahili string is the value.
- `src/content.js`: questions, clue names, tag options, tests, caution notes, the crisis message. Each item has an `en` and an `sw` version.

To add a language, add its text beside `sw` in both files and extend `setLang`.

## Project layout

```
index.html                Entry page
package.json              Scripts and dependencies
vite.config.js            Vite settings (relative base for the Android WebView)
capacitor.config.json     App ID, app name, web folder
.env.example              Companion address
public/favicon.svg        Browser icon
resources/icon.png        1024 px source for launcher icons
resources/splash.png      2732 px source for splash screens
server/companion-proxy.js Proxy that keeps the API key off the phone
src/main.jsx              Starts React
src/App.jsx               All screens and components
src/content.js            Questions, tag lists, tests, seasons, formulas
src/logic.js              Evidence counting, clusters, labels, data migration
src/i18n.js               Language state and Kiswahili strings
src/storage.js            localStorage wrapper
src/styles.css            All styles
```

## Screens

Onboarding (language, consent, pathway) · Home · Discover (15 categories, short or full route, pattern review) · My purpose (map, directions, statement, report) · Growth (30-day experiment, daily reflection, review and season, trusted-person prompts, timeline) · Companion · Me (language, pathway, privacy, data download and deletion).

## Notes

- The Divine revelation category and the faith and ministry tag options appear only with the Christian pathway.
- The Android back button goes back one screen, then to Home, then exits.
- Questions, evidence-label thresholds and the crisis message have not been reviewed by psychologists, faith reviewers or a native Kiswahili speaker.
- The crisis message gives no phone numbers. Add verified local numbers only after you have confirmed them.

## Build the APK in GitHub Actions (when Android SDK is not installed locally)

1. Create a GitHub repository and upload this project (the `.github/workflows/build-android.yml` file must be included).
2. Open the repository's **Actions** tab.
3. Select **Build PURPOSE Android APK**, then choose **Run workflow**.
4. Wait for the workflow to finish successfully.
5. Open the completed workflow run, scroll to **Artifacts**, and download `PURPOSE-debug-apk`.
6. Extract the downloaded artifact. The installable debug file is `app-debug.apk`.

This workflow compiles the APK on a GitHub-hosted runner with Android SDK/JDK installed. It does not require an API key for the app's offline features. The Companion AI requires the separately configured HTTPS proxy described above.
