// Remote deploy script for the aufner.org host, generated per release and run there with `bash -s`.
// Kept free of side effects so test/deploy-script.test.mjs can run it against a temporary $HOME.

// Rollback archives kept in the hosting home after a verified deploy (vps-maintenance C7, 2026-11-28:
// 31 unpruned archives had grown to 744 MB, all of them in the nightly backup).
export const BACKUP_KEEP = 3;

const RELEASE_ID = /^[0-9]{14}-[0-9]+$/;
const SAFE_PATH = /^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;

export function backupName(releaseId) {
    return `lernspiele-backup-${releaseId}.tar.gz`;
}

function assertSafe(value, label, pattern = SAFE_PATH) {
    if (typeof value !== 'string' || !pattern.test(value) || value.split('/').some((part) => part === '..' || part === '.')) {
        throw new Error(`Unsafe ${label} for the remote deploy script: ${JSON.stringify(value)}`);
    }
}

// Bash function that deletes all but the newest `keep` well-formed rollback archives.
// Selection: names matching lernspiele-backup-<14 digits>-<pid>.tar.gz, regular files only,
// sorted by name (the release id starts with a UTC timestamp) in the C locale. The archive of
// the current release is never deleted, and nothing is deleted when it is missing.
export function pruneBackupsFunction(releaseId, keep = BACKUP_KEEP) {
    assertSafe(releaseId, 'release id', RELEASE_ID);
    if (!Number.isInteger(keep) || keep < 1) throw new Error(`Backup retention must be a positive integer, got ${keep}.`);
    // Pure bash on purpose: the chrooted Plesk shell has no /dev/fd, so process substitution fails
    // there (release 20261128233218, no deletion), and the function runs in a `||` context where
    // set -e is off, so every step that can fail returns explicitly before anything is deleted.
    return `prune_backups() {
  local LC_ALL=C
  local keep=${keep}
  local current="${backupName(releaseId)}"
  local -a sorted=() doomed=()
  local path name index count=0
  if [ ! -f "$HOME_DIR/$current" ] || [ -L "$HOME_DIR/$current" ]; then
    echo "Backup pruning skipped: current backup $current is missing." >&2
    return 1
  fi
  for path in "$HOME_DIR"/lernspiele-backup-*.tar.gz; do
    name="\${path##*/}"
    [[ "$name" =~ ^lernspiele-backup-[0-9]{14}-[0-9]+\\.tar\\.gz$ ]] || continue
    [ -f "$path" ] && [ ! -L "$path" ] || continue
    index=\${#sorted[@]}
    while [ "$index" -gt 0 ] && [[ "\${sorted[index-1]}" < "$name" ]]; do
      sorted[index]="\${sorted[index-1]}"
      index=$((index - 1))
    done
    sorted[index]="$name"
    count=$((count + 1))
  done
  [ "\${#sorted[@]}" -eq "$count" ] || { echo "Backup pruning aborted: inconsistent archive list." >&2; return 1; }
  [ "$count" -gt "$keep" ] || { echo "Backup pruning: $count archive(s), nothing to delete."; return 0; }
  for ((index = 1; index < count; index++)); do
    [[ "\${sorted[index-1]}" > "\${sorted[index]}" ]] || { echo "Backup pruning aborted: archive list not sorted." >&2; return 1; }
  done
  for ((index = keep; index < count; index++)); do
    [ "\${sorted[index]}" = "$current" ] || doomed+=("\${sorted[index]}")
  done
  for ((index = 0; index < \${#doomed[@]}; index++)); do
    rm -f -- "$HOME_DIR/\${doomed[index]}" || return 1
    echo "Pruned old backup \${doomed[index]}"
  done
  echo "Backup pruning: kept the newest $keep archive(s) and $current."
}`;
}

export function deployScript({ releaseId, docroot, routes, rootFiles, keep = BACKUP_KEEP }) {
    assertSafe(releaseId, 'release id', RELEASE_ID);
    assertSafe(docroot, 'docroot');
    for (const path of [...routes, ...rootFiles]) assertSafe(path, 'path');
    const remoteStage = `lernspiele-release-${releaseId}`;
    const backup = backupName(releaseId);
    const rootFilesToCopy = [...rootFiles, 'release-info.json', 'checksums.sha256'];
    return `set -euo pipefail
HOME_DIR="$HOME"
DOCROOT="$HOME_DIR/${docroot}"
STAGE="$HOME_DIR/${remoteStage}"
BACKUP="$HOME_DIR/${backup}"
test -d "$DOCROOT"
test ! -L "$DOCROOT"
test -f "$HOME_DIR/.lernspiele-upload-${releaseId}.tar"
mkdir -p "$STAGE"
tar -xf "$HOME_DIR/.lernspiele-upload-${releaseId}.tar" -C "$STAGE"
tar -czf "$BACKUP" -C "$HOME_DIR" "${docroot}"
rollback() {
  status=$?
  trap - EXIT
  if [ "$status" -ne 0 ]; then
    echo "Deploy failed; restoring backup $BACKUP" >&2
    tar -xzf "$BACKUP" -C "$HOME_DIR"
  fi
  exit "$status"
}
trap rollback EXIT
${routes.map((route) => `rm -rf "$DOCROOT/${route}"\nmkdir -p "$(dirname "$DOCROOT/${route}")"\ncp -a "$STAGE/${route}" "$DOCROOT/${route}"`).join('\n')}
${rootFilesToCopy.map((path) => `rm -rf "$DOCROOT/${path}"\ncp -a "$STAGE/${path}" "$DOCROOT/${path}"`).join('\n')}
cd "$DOCROOT"
sha256sum -c "$STAGE/checksums.sha256"
trap - EXIT
echo "Deploy verified. Backup: $BACKUP"
rm -rf "$STAGE"
rm -f "$HOME_DIR/.lernspiele-upload-${releaseId}.tar"
${pruneBackupsFunction(releaseId, keep)}
prune_backups || echo "Warning: backup pruning did not finish; the deploy itself is verified." >&2
`;
}
