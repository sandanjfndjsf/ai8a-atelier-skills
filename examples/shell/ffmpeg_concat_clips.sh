#!/usr/bin/env bash
# ai8a / Atelier — Parallel Multi-Shot Video Render + Seamless FFmpeg Concat
# Prerequisites:
#   1. curl -fsSL https://9eve.com/install.sh | ATELIER_API_KEY="<YOUR_KEY>" sh
#   2. ffmpeg & jq installed
#
# Usage:
#   ./ffmpeg_concat_clips.sh scenes.txt final_story.mp4
set -euo pipefail

SCENES_FILE="${1:-scenes.txt}"
OUT_MP4="${2:-final_story.mp4}"
WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

if [[ ! -f "$SCENES_FILE" ]]; then
  cat > "$WORK_DIR/demo_scenes.txt" <<'EOF'
9:16 morning sunlit coffee bar, handheld push-in on freshly brewed espresso crema, 1x real speed
9:16 warm natural window light, hands lifting matte ceramic latte cup off wooden table, 1x real speed
EOF
  SCENES_FILE="$WORK_DIR/demo_scenes.txt"
fi

echo "[1/3] Submitting parallel 5s video jobs via atelier CLI..."
IDX=0
TASK_IDS=()
while IFS= read -r prompt; do
  [[ -z "${prompt// /}" ]] && continue
  IDX=$((IDX + 1))
  TID="$(atelier video "$prompt" --duration 5 --aspect 9:16 --async --json --quiet | jq -r '.taskId')"
  echo "  Shot #$IDX -> taskId=$TID"
  TASK_IDS+=("$TID")
done < "$SCENES_FILE"

echo "[2/3] Waiting for clips and downloading clean 2K-upscaled MP4s..."
CONCAT_LIST="$WORK_DIR/concat.txt"
: > "$CONCAT_LIST"
N=0
for TID in "${TASK_IDS[@]}"; do
  N=$((N + 1))
  CLIP="$WORK_DIR/shot_${N}.mp4"
  atelier task "$TID" --wait --upscale --strip-meta --out "$CLIP" --quiet
  printf "file '%s'\n" "$CLIP" >> "$CONCAT_LIST"
done

echo "[3/3] Concatenating into $OUT_MP4 via FFmpeg..."
ffmpeg -y -f concat -safe 0 -i "$CONCAT_LIST" -c copy "$OUT_MP4" -loglevel warning
echo "Done -> $OUT_MP4"
