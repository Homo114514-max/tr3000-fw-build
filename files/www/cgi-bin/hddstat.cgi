#!/bin/sh
echo "Content-Type: application/json"
echo ""

DEV="/dev/sda"
if ! command -v smartctl >/dev/null 2>&1; then
  echo '{"error":"smartctl not installed"}'
  exit 0
fi

INFO=$(smartctl -d sat -i -n standby "$DEV" 2>/dev/null)
RC_I=$?
if [ $((RC_I & 2)) -ne 0 ]; then
  if mount | grep -q ' /mnt/wd1tb '; then M=true; else M=false; fi
  printf '{"standby":true,"device":"%s","mounted":%s,"time":%s}\n' "$DEV" "$M" "$(date +%s)"
  exit 0
fi

OUT=$(smartctl -d sat -H -A -n standby "$DEV" 2>/dev/null)
MODEL=$(echo "$INFO" | awk -F: '/Device Model:/{gsub(/^[ \t]+|[ \t]+$/,"",$2);print $2;exit}')
HEALTH=$(echo "$OUT" | grep -o 'PASSED\|FAILED' | head -1)
TEMP=$(echo "$OUT" | awk '$2=="Temperature_Celsius"{print $10;exit}')
POH=$(echo "$OUT" | awk '$2=="Power_On_Hours"{print $10;exit}')
SSC=$(echo "$OUT" | awk '$2=="Start_Stop_Count"{print $10;exit}')
LCC=$(echo "$OUT" | awk '$2=="Load_Cycle_Count"{print $10;exit}')
REALLOC=$(echo "$OUT" | awk '$2=="Reallocated_Sector_Ct"{print $10;exit}')
PEND=$(echo "$OUT" | awk '$2=="Current_Pending_Sector"{print $10;exit}')
OFFUN=$(echo "$OUT" | awk '$2=="Offline_Uncorrectable"{print $10;exit}')
CRC=$(echo "$OUT" | awk '$2=="UDMA_CRC_Error_Count"{print $10;exit}')
PMODE=$(echo "$OUT" | grep -i 'power mode is:' | head -1 | cut -d: -f2- | sed 's/^ *//')

if mount | grep -q ' /mnt/wd1tb '; then MOUNTED=true; else MOUNTED=false; fi
DF=$(df -k /mnt/wd1tb 2>/dev/null | awk 'NR==2{print $2" "$3" "$4" "$5}')
TOTAL=$(echo "$DF" | awk '{print $1}')
USED=$(echo "$DF" | awk '{print $2}')
FREE=$(echo "$DF" | awk '{print $3}')
PCT=$(echo "$DF" | awk '{print $4}' | tr -d '%')

n() { if [ -n "$1" ]; then printf '%s' "$1"; else printf 'null'; fi; }
s() { if [ -n "$1" ]; then printf '"%s"' "$1"; else printf 'null'; fi; }

printf '{"standby":false,"device":"%s","model":%s,"health":%s,"temp":%s,"power_on_hours":%s,"start_stop":%s,"load_cycle":%s,"reallocated":%s,"pending":%s,"offline_uncorrect":%s,"crc":%s,"power_mode":%s,"mounted":%s,"fs_total_kb":%s,"fs_used_kb":%s,"fs_free_kb":%s,"fs_use_pct":%s,"time":%s}\n' \
  "$DEV" "$(s "$MODEL")" "$(s "$HEALTH")" "$(n "$TEMP")" "$(n "$POH")" "$(n "$SSC")" "$(n "$LCC")" "$(n "$REALLOC")" "$(n "$PEND")" "$(n "$OFFUN")" "$(n "$CRC")" "$(s "$PMODE")" "$MOUNTED" "$(n "$TOTAL")" "$(n "$USED")" "$(n "$FREE")" "$(n "$PCT")" "$(date +%s)"
