#!/bin/sh
# 每 3 天凌晨 05:00 重启一次（由 cron 每天 05:00 调用，按日期状态判断）
# 状态文件: /etc/scheduled-reboot.state（记录上次执行重启的日期 YYYY-MM-DD）
# 用法: scheduled-reboot-3d.sh [--dry-run]
#   --dry-run 只打印判断结果，不写状态、不重启（用于测试）

STATE="/etc/scheduled-reboot.state"
DRY=0
[ "$1" = "--dry-run" ] && DRY=1

TODAY=$(date +%Y-%m-%d)
LAST=$(cat "$STATE" 2>/dev/null)

# 首次运行：记录基线日期（3 天后触发第一次重启）
if [ -z "$LAST" ]; then
	if [ "$DRY" = "1" ]; then
		echo "[dry-run] 首次运行：将会记录基线日期 $TODAY（不重启）"
		exit 0
	fi
	echo "$TODAY" > "$STATE"
	logger -t scheduled-reboot "baseline set: $TODAY"
	echo "baseline set: $TODAY"
	exit 0
fi

LE=$(date -d "$LAST" +%s 2>/dev/null)
TE=$(date -d "$TODAY" +%s 2>/dev/null)

# 状态损坏时重置为今天，避免误重启
if [ -z "$LE" ] || [ -z "$TE" ]; then
	if [ "$DRY" = "1" ]; then
		echo "[dry-run] 状态文件异常（last=$LAST），将重置为 $TODAY"
		exit 0
	fi
	echo "$TODAY" > "$STATE"
	logger -t scheduled-reboot "invalid state '$LAST', reset to $TODAY"
	exit 0
fi

DIFF=$(( (TE - LE) / 86400 ))

if [ "$DIFF" -ge 3 ]; then
	if [ "$DRY" = "1" ]; then
		echo "[dry-run] last=$LAST today=$TODAY diff=${DIFF}天 -> 应执行重启"
		exit 0
	fi
	echo "$TODAY" > "$STATE"
	sync
	logger -t scheduled-reboot "3-day interval reached (last=$LAST today=$TODAY), rebooting"
	echo "rebooting: last=$LAST today=$TODAY diff=${DIFF}d"
	sleep 2
	reboot
else
	if [ "$DRY" = "1" ]; then
		echo "[dry-run] last=$LAST today=$TODAY diff=${DIFF}天 -> 不重启"
	else
		logger -t scheduled-reboot "skip (last=$LAST today=$TODAY diff=${DIFF}d)"
	fi
fi
