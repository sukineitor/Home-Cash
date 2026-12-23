#!/usr/bin/env bash
# Compila el APK de Home Cash.  Uso: scripts/build-apk.sh [release|debug]
# Requiere Java 21, ANDROID_HOME con platforms;android-36 y, para release, HOMECASH_SIGNING.
set -euo pipefail
cd "$(dirname "$0")/.."
type="${1:-release}"
rm -rf dist-app
APP_BUILD=1 npx vite build --outDir dist-app
# Lo que la app no usa: capturas y fuentes antiguas, y la descarga del propio APK.
rm -rf dist-app/assets/aistudio dist-app/assets/home-cash-splash.webp dist-app/app
npx cap sync android
cd android
if [ "$type" = release ]; then
  : "${HOMECASH_SIGNING:?Falta HOMECASH_SIGNING (archivo .properties con la firma)}"
  ./gradlew --console=plain -q assembleRelease
else
  ./gradlew --console=plain -q assembleDebug
fi
ls -la app/build/outputs/apk/"$type"/*.apk
