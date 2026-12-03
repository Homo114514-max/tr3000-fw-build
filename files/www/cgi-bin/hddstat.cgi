#!/bin/sh
# 硬盘状态 CGI：动态识别 /mnt/wd1tb 对应的块设备，支持 ?wake=1 手动唤醒
echo "Content-Type: application/json"
echo ""

MOUNT=/mnt/wd1tb
WAKE=0
case "$QUERY_STRING" in
  *wake=1*) WAKE=1 ;;
esac

# 找到挂载的分区，再推导整盘设备（sda1->sda, nvme0n1p1->nvme0n1, mmcblk0p1->mmcblk0）
PART=$(df -P "$MOUNT" 2>/dev/null | awk 'NR==2{print $1}')
if [ -z "$PART" ] || [ ! -b "$PART" ]; then
  printf '{"error":"not mounted or device missing","mounted":false,"time":%s}\n' "$(date +%s)"
  exit 0
fi
DEV="$PART"
case "$DEV" in
  /dev/sd[a-z][0-9]*) DEV=$(echo "$DEV" | sed 's/[0-9]*$//') ;;
  /dev/nvme[0-9]n[0-9]p[0-9]*) DEV=$(echo "$DEV" | sed 's/p[0-9]*$//') ;;
  /dev/mmcblk[0-9]p[0-9]*) DEV=$(echo "$DEV" | sed 's/p[0-9]*$//') ;;
esac

# 判断电源模式（不唤醒；只有明确 STANDBY 才返回休眠）
INFO=$(smartctl -d sat -i -n standby "$DEV" 2>&1)
RC_INFO=$?
case "$INFO" in
  *STANDBY*|*standby*)
    printf '{"standby":true,"device":"%s","mounted":true,"time":%s}\n' "$DEV" "$(date +%s)"
    exit 0
    ;;
esac
if [ "$RC_INFO" -ne 0 ] || ! echo "$INFO" | grep -q 'Power mode is:'; then
  # 设备存在但 smartctl 打不开：返回错误，不再误报"休眠"
  printf '{"error":"smartctl cannot read device","device":"%s","mounted":true,"time":%s}\n' "$DEV" "$(date +%s)"
  exit 0
fi

# 手动刷新：不带 -n standby，强制唤醒并读取
if [ "$WAKE" -eq 1 ]; then
  OUT=$(smartctl -d sat -H -A "$DEV" 2>/dev/null)
else
  OUT=$(smartctl -d sat -H -A -n standby "$DEV" 2>/dev/null)
fi
if [ -z "$OUT" ]; then
  printf '{"error":"SMART read failed","device":"%s","mounted":true,"time":%s}\n' "$DEV" "$(date +%s)"
  exit 0
fi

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
PMODE=$(echo "$INFO" | grep -i 'Power mode is:' | head -1 | cut -d: -f2- | sed 's/^ *//')

if mount | grep -q " $MOUNT "; then MOUNTED=true; else MOUNTED=false; fi
DF=$(df -k "$MOUNT" 2>/dev/null | awk 'NR==2{print $2" "$3" "$4" "$5}')
TOTAL=$(echo "$DF" | awk '{print $1}')
USED=$(echo "$DF" | awk '{print $2}')
FREE=$(echo "$DF" | awk '{print $3}')
PCT=$(echo "$DF" | awk '{print $4}' | tr -d '%')

n() { if [ -n "$1" ]; then printf '%s' "$1"; else printf 'null'; fi; }
s() { if [ -n "$1" ]; then printf '"%s"' "$1"; else printf 'null'; fi; }

printf '{"standby":false,"device":"%s","model":%s,"health":%s,"temp":%s,"power_on_hours":%s,"start_stop":%s,"load_cycle":%s,"reallocated":%s,"pending":%s,"offline_uncorrect":%s,"crc":%s,"power_mode":%s,"mounted":%s,"fs_total_kb":%s,"fs_used_kb":%s,"fs_free_kb":%s,"fs_use_pct":%s,"time":%s,"wake":%s}\n' \
  "$DEV" "$(s "$MODEL")" "$(s "$HEALTH")" "$(n "$TEMP")" "$(n "$POH")" "$(n "$SSC")" "$(n "$LCC")" "$(n "$REALLOC")" "$(n "$PEND")" "$(n "$OFFUN")" "$(n "$CRC")" "$(s "$PMODE")" "$MOUNTED" "$(n "$TOTAL")" "$(n "$USED")" "$(n "$FREE")" "$(n "$PCT")" "$(date +%s)" "$WAKE"
