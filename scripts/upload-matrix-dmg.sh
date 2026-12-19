#!/bin/bash
# Lädt die Mac-Fassung von Matrix außerhalb des App Stores (DMG, Apple Silicon, kauft über Paddle) auf den Server:
# ~/html/programmiere/downloads/matrix/Matrix-<version>-mac-arm64.dmg und daneben <datei>.sha256 (Format von
# `shasum -a 256 -c`). Der Ordner liegt außerhalb der Verzeichnisse, die scripts/deploy-own-server.sh mit --delete
# spiegelt; dieses Skript löscht nichts, auch keine älteren Versionen.
# Vorher geprüft: die Datei ist mit „Developer ID“ signiert und notarisiert (Ticket angeheftet), sonst Abbruch: ein
# Ad-hoc-signiertes DMG sperrt Gatekeeper nach dem Browser-Download.
# Danach: in src/site.ts `matrixDmgVersion`/`matrixDmg` (und `matrixDmgMacos`, falls geändert) setzen, ship, deploy.
# Aufruf: bash scripts/upload-matrix-dmg.sh <version> [<dmg-datei>] [--dry-run]
#   Standard-Quelle: ~/matrix/app/target/release/bundle/dmg/Matrix LLM_<version>_aarch64.dmg
set -euo pipefail
cd "$(dirname "$0")/.."
DRY=""; ARGS=()
for a in "$@"; do [ "$a" = "--dry-run" ] && DRY=1 || ARGS+=("$a"); done
V="${ARGS[0]:?Aufruf: upload-matrix-dmg.sh <version> [<dmg-datei>] [--dry-run]}"
SRC="${ARGS[1]:-$HOME/matrix/app/target/release/bundle/dmg/Matrix LLM_${V}_aarch64.dmg}"
F="Matrix-${V}-mac-arm64.dmg"
DIR="html/programmiere/downloads/matrix"
URL="https://programmiere.de/downloads/matrix/$F"
TARGET="web412@whistle-blower.net"
KEY=".deploy/id_ed25519"; KH=".deploy/known_hosts"
[ -f "$KEY" ] || { echo "upload: kein Schlüssel in .deploy/"; exit 1; }
SSH="ssh -i $KEY -o UserKnownHostsFile=$KH -o StrictHostKeyChecking=yes -o IdentitiesOnly=yes -o BatchMode=yes"

[ -f "$SRC" ] || { echo "upload: DMG fehlt: $SRC"; exit 1; }
spctl -a -t open --context context:primary-signature "$SRC" 2>/dev/null \
  && xcrun stapler validate -q "$SRC" 2>/dev/null \
  || { echo "upload: $SRC ist nicht mit Developer ID signiert und notarisiert — Gatekeeper würde es sperren"; exit 1; }

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
HASH=$(shasum -a 256 "$SRC" | cut -d' ' -f1)
printf '%s  %s\n' "$HASH" "$F" > "$TMP/$F.sha256"
SIZE=$(stat -f %z "$SRC")
echo "upload: $F ($SIZE Bytes, SHA-256 $HASH) → $TARGET:$DIR/"
[ -n "$DRY" ] && { echo "upload: --dry-run, nichts übertragen"; exit 0; }

$SSH "$TARGET" "mkdir -p $DIR && chmod 755 html/programmiere/downloads $DIR"
# Der Server kennt .dmg sonst als „application/x-troff-man“; mit dem richtigen Typ behandelt der Browser es als Abbild.
$SSH "$TARGET" "printf 'AddType application/x-apple-diskimage .dmg\\n' > $DIR/.htaccess && chmod 644 $DIR/.htaccess"
rsync -t --partial -e "$SSH" "$SRC" "$TARGET:$DIR/$F"
rsync -t -e "$SSH" "$TMP/$F.sha256" "$TARGET:$DIR/$F.sha256"
# Rechte auf dem Server setzen (lokales chmod greift in Claudes Mac-Umgebung nicht, s. deploy-own-server.sh)
$SSH "$TARGET" "chmod 644 $DIR/$F $DIR/$F.sha256 && cd $DIR && shasum -a 256 -c $F.sha256"
got=$(curl -sI "$URL" | tr -d '\r' | awk 'tolower($1)=="content-length:"{print $2}')
[ "$got" = "$SIZE" ] || { echo "upload: FEHLER — $URL liefert Länge '${got:-keine}' statt $SIZE"; exit 1; }
echo "upload: fertig — $URL"
