#!/bin/sh
# 信道分析 CGI 数据接口（绕过 LuCI ACL/会话，直接由 uhttpd 以 root 执行）
#   GET /cgi-bin/chan.cgi         -> {"devices": { "ra0": {...info...}, "rax0": {...} }}
#   GET /cgi-bin/chan.cgi?scan=1  -> {"scan": { "ra0": [ ...APs... ], "rax0": [...] }}
PATH=/usr/sbin:/usr/bin:/sbin:/bin
printf 'Content-Type: application/json\r\nCache-Control: no-store, no-cache, must-revalidate\r\nPragma: no-cache\r\n\r\n'

QS="${QUERY_STRING:-}"

if [ "$QS" = "scan=1" ]; then
	printf '{"scan":{'
	first=1
	ubus call iwinfo devices 2>/dev/null | jsonfilter -e '@.devices[*]' 2>/dev/null | while read -r d; do
		[ -n "$d" ] || continue
		out=$(iwinfo -j "$d" scan 2>/dev/null)
		[ -n "$out" ] || out='[]'
		if [ "$first" = "1" ]; then
			first=0
		else
			printf ','
		fi
		printf '"%s":%s' "$d" "$out"
	done
	printf '}}'
else
	out=$(iwinfo -j 2>/dev/null)
	[ -n "$out" ] || out='{}'
	printf '{"devices":%s}' "$out"
fi
