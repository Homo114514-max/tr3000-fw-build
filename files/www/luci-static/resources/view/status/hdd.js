'use strict';
'require view';
'require ui';

function getJSON(url) {
	return fetch(url, { cache: 'no-store' }).then(function(r) {
		if (!r.ok) throw new Error('HTTP ' + r.status);
		return r.json();
	});
}

function row(label, value) {
	return E('tr', { 'class': 'tr' }, [
		E('td', { 'class': 'td' }, label),
		E('td', { 'class': 'td' }, String(value))
	]);
}

return view.extend({
	render: function() {
		var body = E('tbody', {});
		var summary = E('div', { 'style': 'margin:8px 0;font-size:1.05em' }, '加载中...');
		var table = E('table', { 'class': 'table' }, [
			E('tr', { 'class': 'tr table-titles' }, [
				E('th', { 'class': 'th' }, '项目'),
				E('th', { 'class': 'th' }, '数值')
			]),
			body
		]);
		var container = E('div', {}, [
			E('h2', {}, '硬盘状态'),
			summary,
			table,
			E('p', { 'style': 'color:#888;margin-top:8px' },
				'数据来自硬盘 SMART（USB 桥接 SAT 透传），每 10 秒自动刷新；硬盘休眠时不会唤醒。')
		]);

		function fmt(v, unit) {
			if (v === null || v === undefined) return '-';
			return v + (unit || '');
		}

		function gb(kb) {
			return Math.round(kb / 1048576 * 10) / 10;
		}

		function update() {
			return getJSON('/cgi-bin/hddstat.cgi').then(function(d) {
				while (body.firstChild)
					body.removeChild(body.firstChild);
				if (d.error) {
					summary.textContent = '错误: ' + d.error;
					return;
				}
				if (d.standby) {
					summary.textContent = '硬盘状态: 休眠中（STANDBY）';
					return;
				}
				summary.textContent = '硬盘状态: ' + (d.health === 'PASSED' ? '正常' : '异常')
					+ ' | 温度: ' + fmt(d.temp, ' °C')
					+ ' | 当前模式: ' + (d.power_mode || '-');
				body.appendChild(row('设备', d.device || '/dev/sda'));
				body.appendChild(row('型号', d.model || '-'));
				body.appendChild(row('温度', fmt(d.temp, ' °C')));
				body.appendChild(row('健康评估', d.health || '-'));
				body.appendChild(row('通电时间', fmt(d.power_on_hours, ' 小时')));
				body.appendChild(row('启停次数', fmt(d.start_stop)));
				body.appendChild(row('负载循环次数', fmt(d.load_cycle)));
				body.appendChild(row('重映射扇区', fmt(d.reallocated)));
				body.appendChild(row('待映射扇区', fmt(d.pending)));
				body.appendChild(row('离线不可修扇区', fmt(d.offline_uncorrect)));
				body.appendChild(row('CRC 错误', fmt(d.crc)));
				if (d.fs_total_kb)
					body.appendChild(row('空间', gb(d.fs_used_kb) + ' / ' + gb(d.fs_total_kb)
						+ ' GB（已用 ' + (d.fs_use_pct || '?') + '%）'));
				body.appendChild(row('挂载', d.mounted ? '已挂载 /mnt/wd1tb' : '未挂载'));
				body.appendChild(row('刷新时间', new Date((d.time || 0) * 1000).toLocaleString()));
			}).catch(function(e) {
				summary.textContent = '读取失败: ' + e;
			});
		}

		update();
		window.setInterval(update, 10000);
		return container;
	}
});
