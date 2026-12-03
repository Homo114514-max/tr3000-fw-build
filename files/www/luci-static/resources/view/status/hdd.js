'use strict';
'require view';
'require ui';

function getJSON(url) {
	return fetch(url, { cache: 'no-store', credentials: 'same-origin' }).then(function(r) {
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
		var updated = E('div', { 'style': 'color:#888;font-size:0.9em' }, '');
		var btn = E('button', { 'class': 'btn cbi-button cbi-button-apply', 'style': 'margin-right:8px' }, '立即刷新（唤醒硬盘）');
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
			E('div', { 'style': 'margin:10px 0' }, [btn, updated]),
			table,
			E('p', { 'style': 'color:#888;margin-top:8px' },
				'数据来自硬盘 SMART；自动每 10 秒刷新（不唤醒硬盘）。点击「立即刷新」会短暂唤醒硬盘并读取最新状态。')
		]);

		function fmt(v, unit) {
			if (v === null || v === undefined) return '-';
			return v + (unit || '');
		}
		function gb(kb) {
			return Math.round(kb / 1048576 * 10) / 10;
		}
		function renderData(d) {
			while (body.firstChild)
				body.removeChild(body.firstChild);
			if (d.error) {
				summary.textContent = '读取失败: ' + d.error;
				return;
			}
			if (d.standby) {
				summary.textContent = '硬盘状态: 休眠中（自动检测不唤醒；点「立即刷新」唤醒后读取）';
				body.appendChild(row('设备', d.device || '-'));
				updated.textContent = '最后检查: ' + new Date().toLocaleTimeString();
				return;
			}
			summary.textContent = '硬盘状态: ' + (d.health === 'PASSED' ? '正常' : '异常')
				+ ' | 温度: ' + fmt(d.temp, ' °C')
				+ ' | 模式: ' + (d.power_mode || '-');
			body.appendChild(row('设备', d.device || '-'));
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
			updated.textContent = '最后刷新: ' + new Date((d.time || 0) * 1000).toLocaleString();
		}
		function update(wake) {
			var url = '/cgi-bin/hddstat.cgi' + (wake ? '?wake=1&t=' + Date.now() : '?t=' + Date.now());
			if (wake) {
				btn.disabled = true;
				btn.textContent = '正在唤醒/读取...';
				summary.textContent = '正在唤醒硬盘并读取 SMART...';
			}
			return getJSON(url).then(function(d) {
				renderData(d);
			}).catch(function(e) {
				summary.textContent = '读取失败: ' + e;
			}).then(function() {
				if (wake) {
					btn.disabled = false;
					btn.textContent = '立即刷新（唤醒硬盘）';
				}
			});
		}
		btn.addEventListener('click', function() { update(true); });
		update(false);
		window.setInterval(function() { update(false); }, 10000);
		return container;
	}
});
