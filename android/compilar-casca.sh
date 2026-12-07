#!/bin/bash
# Compila a "casca" do app Android (codigo + icone, sem os arquivos do jogo) com o Android SDK.
# Roda no GitHub Actions (que ja tem o SDK). Saida em saida/: casca.apk + as ferramentas para montar o APK final.
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-$ANDROID_SDK_ROOT}
BT=$SDK/build-tools/$(ls "$SDK/build-tools" | sort -V | tail -1)
PLAT=$SDK/platforms/android-34
[ -d "$PLAT" ] || PLAT=$SDK/platforms/$(ls "$SDK/platforms" | sort -V | tail -1)
OUT=../saida
rm -rf "$OUT" obj && mkdir -p "$OUT" obj/classes
"$BT/aapt2" compile --dir res -o obj/res.zip
"$BT/aapt2" link -o obj/casca.apk -I "$PLAT/android.jar" --manifest AndroidManifest.xml obj/res.zip \
  --min-sdk-version 21 --target-sdk-version 34 --version-code "${VERSAO_CODIGO:-6}" --version-name "${VERSAO:-1.5}"
javac -nowarn -source 8 -target 8 -bootclasspath "$PLAT/android.jar" -d obj/classes $(find src -name '*.java')
"$BT/d8" --release --min-api 21 --lib "$PLAT/android.jar" --output obj $(find obj/classes -name '*.class')
(cd obj && zip -q casca.apk classes.dex)
cp obj/casca.apk "$BT/lib/apksigner.jar" "$BT/zipalign" "$OUT/"
mkdir -p "$OUT/lib64" && cp "$BT"/lib64/libc++.so* "$OUT/lib64/" 2>/dev/null || true
echo "build-tools $(basename "$BT") | plataforma $(basename "$PLAT")" > "$OUT/versoes.txt"
cat "$OUT/versoes.txt"
