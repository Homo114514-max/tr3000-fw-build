#!/bin/sh
# 恢复 MTK 闭源驱动适配的 iwinfo 原版库（防止官方新版 libiwinfo 覆盖后无线设备识别失效）
# 用法：ssh 到路由器执行：sh /usr/bin/restore-iwinfo.sh
# 背景：官方 libiwinfo(2026.05.26+) 不支持 MTK 闭源驱动（mtwifi），升级后 iwinfo 设备列表为空、
#       无线页面/信道分析空白；需恢复固件原版定制 libiwinfo(2026.01.14)。
set -e
ROM=/rom
RC=0

restore_file() {
  _f="$1"
  if [ -f "$ROM/$_f" ] && [ -f "/$_f" ]; then
    _a=$(md5sum "$ROM/$_f" | cut -d' ' -f1)
    _b=$(md5sum "/$_f" | cut -d' ' -f1)
    if [ "$_a" != "$_b" ]; then
      cp -a "$ROM/$_f" "/$_f"
      echo "  已恢复 /$_f"
      RC=1
    fi
  fi
}

echo "== 恢复 iwinfo 原版文件 =="
restore_file usr/lib/libiwinfo.so.20230701
restore_file usr/lib/rpcd/iwinfo.so
restore_file usr/lib/ucode/iwinfo.so
restore_file usr/share/ucode/iwinfo.uc
if [ -d "$ROM/usr/share/libiwinfo" ] && [ "$(md5sum "$ROM/usr/share/libiwinfo/devices.txt" 2>/dev/null | cut -d' ' -f1)" != "$(md5sum /usr/share/libiwinfo/devices.txt 2>/dev/null | cut -d' ' -f1)" ]; then
  rm -rf /usr/share/libiwinfo
  cp -a "$ROM/usr/share/libiwinfo" /usr/share/libiwinfo
  echo "  已恢复 /usr/share/libiwinfo"
  RC=1
fi

if [ "$RC" = 1 ]; then
  /etc/init.d/rpcd restart 2>/dev/null || true
  sleep 1
fi
echo "== 验证 =="
echo -n "  iwinfo 无线设备: "; iwinfo 2>/dev/null | grep -c ESSID
echo -n "  ubus iwinfo devices: "; ubus call iwinfo devices 2>/dev/null | tr -d '\n ' | head -c 200; echo
echo "完成"
