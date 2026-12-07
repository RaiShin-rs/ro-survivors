#!/bin/bash
# Monta o APK final: casca (gerada pelo GitHub Actions no branch apk-build) + os arquivos do jogo, alinha e assina.
# uso: SENHA=... [SITE=https://seu-dominio/] android/montar-apk.sh <pasta do jogo (a que tem index.html)> <pasta com casca.apk, apksigner.jar, zipalign> <chave.jks> <saida.apk>
# A pasta do jogo e a dist-offline/ (copia que roda sem internet). Com SITE, o app abre o jogo online e usa a copia so sem internet.
# A chave tem que ser sempre a mesma: com outra chave o celular nao atualiza o app (teria que desinstalar e perderia o save).
set -euo pipefail
JOGO=$(realpath "$1"); FERR=$(realpath "$2"); CHAVE=$(realpath "$3"); SAIDA=$(realpath -m "$4")
AQUI=$(dirname "$(realpath "$0")")
T=$(mktemp -d)
cp "$FERR/casca.apk" "$T/app.apk"
mkdir -p "$T/assets/www" && cp -r "$JOGO/." "$T/assets/www/"
python3 "$AQUI/compat.py" "$T/assets/www" # ajustes para celular antigo, so na copia do APK
if [ -n "${SITE:-}" ]; then echo "$SITE" > "$T/assets/www/site.txt"; fi
cd "$T"
# imagens, musica e fontes ja sao comprimidas: vao guardadas sem compressao (o app le direto e a musica pode pular trechos)
MIDIA=('*.png' '*.jpg' '*.jpeg' '*.webp' '*.gif' '*.mp3' '*.ogg' '*.m4a' '*.woff2' '*.woff')
zip -q -r -0 app.apk assets -i "${MIDIA[@]}"
zip -q -r -9 app.apk assets -x "${MIDIA[@]}"
LD_LIBRARY_PATH="$FERR/lib64" "$FERR/zipalign" -f 4 app.apk alinhado.apk
java -jar "$FERR/apksigner.jar" sign --ks "$CHAVE" --ks-pass env:SENHA --out "$SAIDA" alinhado.apk
java -jar "$FERR/apksigner.jar" verify "$SAIDA" && echo "ok: $SAIDA"
rm -rf "$T"
