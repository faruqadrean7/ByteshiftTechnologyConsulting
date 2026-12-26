#!/usr/bin/env bash
set -euo pipefail

# Run from any directory. Both archives are encrypted before they reach disk.
repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
env_file="${COMPOSE_ENV_FILE:-$repo_dir/.env.production}"
: "${BACKUP_DIR:?Set BACKUP_DIR to a writable backup directory}"
: "${AGE_RECIPIENT:?Set AGE_RECIPIENT to an age public recipient}"

command -v docker >/dev/null
command -v age >/dev/null
test -f "$env_file"
mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"
umask 077

stamp="$(date -u +%Y%m%dT%H%M%SZ)"
prefix="$BACKUP_DIR/byteshift-$stamp"
db_archive="$prefix-postgres.dump.age"
media_archive="$prefix-uploads.tar.age"
cleanup() {
  rm -f "$db_archive.partial" "$media_archive.partial"
}
trap cleanup EXIT

compose=(docker compose --env-file "$env_file" -f "$repo_dir/compose.prod.yaml")
"${compose[@]}" exec -T db pg_dump -U byteshift -d byteshift -Fc \
  | age -r "$AGE_RECIPIENT" -o "$db_archive.partial"
"${compose[@]}" exec -T api tar -C /var/lib/byteshift/uploads -cf - . \
  | age -r "$AGE_RECIPIENT" -o "$media_archive.partial"
mv "$db_archive.partial" "$db_archive"
mv "$media_archive.partial" "$media_archive"
(
  cd "$BACKUP_DIR"
  sha256sum "$(basename "$db_archive")" "$(basename "$media_archive")" \
    > "$(basename "$prefix")-sha256.txt"
)
printf 'Encrypted backup: %s and %s\n' "$db_archive" "$media_archive"
