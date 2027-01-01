# Hồng Hoang Lộ Android (Capacitor)

The Android wrapper packages the existing Vite game locally; it does not load GitHub Pages as its main game screen.

## Build locally

Requirements: Node.js 20+, Android Studio, Android SDK, and JDK 21.

```bash
npm install
npm run android:debug
```

Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

For a release bundle, run `npm run android:release`. The resulting AAB is unsigned by default. Google Play requires an upload-key signature. Configure protected signing before publishing; never commit keystore files or passwords.

## GitHub Actions

Open Actions → Android APK and AAB → Run workflow. When successful, download the artifact `hong-hoang-lo-android-<run number>`. It contains a debug APK for device testing and an unsigned release AAB pending signing setup. Relevant pushes to main also trigger a build.

## App identity

- Application ID: `com.thongdz09.honghoanglo`
- Display name: `Hồng Hoang Lộ`

Choose the final application ID before publishing; changing it later creates a different Play Store app.
