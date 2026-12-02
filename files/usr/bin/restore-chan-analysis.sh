#!/bin/sh
# 重新部署“信道分析”修复（官方 LuCI 升级覆盖后执行一次即可）
# 用法：ssh 到路由器执行：/usr/bin/restore-chan-analysis.sh
# 依赖：/root/chan-analysis/ 下保存的 chan.cgi 与 channel_analysis_v2.js
set -e
D=/root/chan-analysis
[ -f "$D/chan.cgi" ] || { echo "缺少 $D/chan.cgi"; exit 1; }
[ -f "$D/channel_analysis_v2.js" ] || { echo "缺少 $D/channel_analysis_v2.js"; exit 1; }

mkdirc() { [ -d "$1" ] || mkdir -p "$1"; }

mkdirc /www/cgi-bin
cp -a "$D/chan.cgi" /www/cgi-bin/chan.cgi
chmod +x /www/cgi-bin/chan.cgi

mkdirc /www/luci-static/resources/view/status
cp -a "$D/channel_analysis_v2.js" /www/luci-static/resources/view/status/channel_analysis_v2.js

M=/usr/share/luci/menu.d/luci-mod-status.json
if [ -f "$M" ] && ! grep -q 'status/channel_analysis_v2' "$M"; then
	sed -i 's#"path": *"status/channel_analysis"#"path": "status/channel_analysis_v2"#' "$M" 2>/dev/null || true
	# 兼容压缩成单行的菜单文件
	sed -i 's#"path":"status/channel_analysis"#"path":"status/channel_analysis_v2"#' "$M" 2>/dev/null || true
fi

# 清除 LuCI 菜单缓存
rm -f /tmp/luci-indexcache* /tmp/luci-modulecache* 2>/dev/null || true

# 如果是升级后 iwinfo 失效，顺带恢复（脚本存在才执行）
[ -x /usr/bin/restore-iwinfo.sh ] && /usr/bin/restore-iwinfo.sh

echo "信道分析修复已重新部署完成"
