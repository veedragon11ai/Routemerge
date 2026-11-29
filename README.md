# Routemerge

All-India travel app: plan trips, compare transport and stays, and **Merge Compare** — line up every provider on the same route with price spread (cheapest vs highest), batch sizes, and side-by-side picks.

Built with [Expo](https://expo.dev) (React Native) for **Google Play** release.

## Run locally

```bash
git clone https://github.com/veedragon11ai/Routemerge.git
cd Routemerge
npm install
npx expo start
```

Press `a` for Android emulator or scan the QR code with **Expo Go** on your phone (same Wi‑Fi as your PC).

**Windows:** If `npm install` fails with `ENOTEMPTY` under OneDrive, clone or copy the project to a local folder such as `C:\dev\Routemerge` and install there.

## Install APK (GitHub Releases)

Pre-built debug APKs are attached to [GitHub Releases](https://github.com/veedragon11ai/Routemerge/releases) when a version tag is pushed (`v1.0.0`, etc.). Download `app-debug.apk`, enable **Install unknown apps** on Android, and open the file.

To rebuild: Actions → **Build Android APK** → **Run workflow**, or push a new `v*` tag.

## Play Store build (EAS)

1. Install EAS CLI: `npm i -g eas-cli`
2. Log in: `eas login`
3. Configure: `eas build:configure`
4. Production AAB: `eas build -p android --profile production`
5. Upload the `.aab` in [Google Play Console](https://play.google.com/console).

Set `android.package` in `app.json` (`com.routemerge.app`) before your first store upload — it cannot change later.

## Data

Sample routes live in `data/experiences.ts`. Replace with your own price index (Firestore, Airtable sync, or admin CMS) before marketing the app as live pricing.

## Screens

| Area | Tab / route |
|------|-------------|
| Explore India, search | Explore |
| Merge Compare hub | Merge |
| Plan → transport → stays | Plan |
| Saved trip + group expenses | Trips |
| Community | Community |
| Provider lineup | `/experience/[id]/merge` |
| Side-by-side two providers | `/compare` |

## Privacy

Add a privacy policy URL in Play Console. If you add Firebase Analytics or Maps, declare them in the Data safety form.