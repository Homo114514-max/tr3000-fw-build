#!/bin/sh
# ksmbd 看门狗 v2：每分钟检查 445 端口 + ksmbd.mountd，异常自动重启
LOG=/tmp/ksmbd-watchdog.log
DEV_MOUNT=/mnt/wd1tb

log() {
  logger -t ksmbd-watchdog "$1"
  echo "$(date '+%Y-%m-%d %H:%M:%S') $1" >> "$LOG"
}

# 硬盘没挂载时不处理（避免无意义重启）
mount | grep -q " $DEV_MOUNT " || exit 0

healthy=1
netstat -tln 2>/dev/null | grep -q ':445 ' || healthy=0
pgrep -f ksmbd.mountd >/dev/null 2>&1 || healthy=0

# 445 在但 mountd 卡死时，尝试轻量 IPC 探测（带超时）
if [ "$healthy" -eq 1 ] && command -v timeout >/dev/null 2>&1; then
  timeout 5 ksmbd.control -l >/dev/null 2>&1 || healthy=0
fi

[ "$healthy" -eq 1 ] && exit 0

log "abnormal (445/mountd/ipc), restarting ksmbd"
/etc/init.d/ksmbd restart >/dev/null 2>&1
sleep 3

if netstat -tln 2>/dev/null | grep -q ':445 ' && pgrep -f ksmbd.mountd >/dev/null 2>&1; then
  log "restart OK"
else
  log "restart FAILED"
fi
