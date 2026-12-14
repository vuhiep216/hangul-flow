#!/usr/bin/env bash
# drift.sh — kiểm tra provenance của hangul-vault. CHỈ ĐỌC, không sửa file nào.
# Chạy từ repo root:  bash hangul-vault/_tools/drift.sh [thư-mục-vault]
#
#   BROKEN     neo không còn trong file (hoặc file mất)  → lỗi: một khẳng định đã sai, sửa ngay
#   AMBIGUOUS  neo xuất hiện > 1 dòng                     → cảnh báo: chọn neo khác
#   CHANGED    file trong sources khác verified_commit    → cảnh báo: đáng đọc lại
#   MISSING    file trong sources không còn tồn tại       → lỗi
set -u
VAULT="${1:-hangul-vault}"
HEAD_SHORT=$(git rev-parse --short HEAD)
broken=0; ambiguous=0; changed=0; pages=0

while IFS= read -r -d '' page; do
  case "$page" in */_templates/*) continue ;; esac
  fm=$(awk 'NR==1 && /^---$/ {f=1; next} f && /^---$/ {exit} f' "$page")
  [ -z "$fm" ] && continue
  pages=$((pages+1))
  commit=$(printf '%s\n' "$fm" | sed -n 's/^verified_commit:[[:space:]]*//p' | tr -d "\"' ")
  section=""
  while IFS= read -r line; do
    case "$line" in
      sources:*) section=sources; continue ;;
      anchors:*) section=anchors; continue ;;
      [a-z_]*:*) section=""; continue ;;
    esac
    item=$(printf '%s' "$line" | sed -n 's/^[[:space:]]*-[[:space:]]*//p')
    [ -z "$item" ] && continue
    if [ "$section" = anchors ]; then
      item=${item#\'}; item=${item%\'}; item=${item//\'\'/\'}
      file=${item%% :: *}; needle=${item#* :: }
      if [ ! -f "$file" ]; then
        echo "BROKEN     $page :: $file (file không tồn tại)"; broken=$((broken+1)); continue
      fi
      n=$(grep -cF -- "$needle" "$file")
      if [ "$n" -eq 0 ]; then
        echo "BROKEN     $page :: $file :: $needle"; broken=$((broken+1))
      elif [ "$n" -gt 1 ]; then
        echo "AMBIGUOUS  $page :: $file :: $needle ($n dòng)"; ambiguous=$((ambiguous+1))
      fi
    elif [ "$section" = sources ]; then
      item=${item#\'}; item=${item%\'}; item=${item#\"}; item=${item%\"}
      if [ ! -e "$item" ]; then
        echo "MISSING    $page :: $item"; broken=$((broken+1))
      elif [ -n "$commit" ] && ! git diff --quiet "$commit" -- "$item" 2>/dev/null; then
        echo "CHANGED    $page :: $item (khác $commit)"; changed=$((changed+1))
      fi
    fi
  done <<< "$fm"
done < <(find "$VAULT" -name '*.md' -print0)

echo "---"
echo "HEAD=$HEAD_SHORT pages=$pages broken=$broken ambiguous=$ambiguous changed=$changed"
[ "$broken" -eq 0 ]
