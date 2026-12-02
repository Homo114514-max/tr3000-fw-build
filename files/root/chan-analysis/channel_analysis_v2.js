'use strict';
'require view';
'require ui';

function getJSON(url) {
	return fetch(url, { cache: 'no-store' }).then(function(r) {
		if (!r.ok) throw new Error('HTTP ' + r.status);
		return r.json();
	});
}

var _devs = [];
var _ui = {};
var _info = {};

function bandOf(ch) {
	if (ch == null) return '-';
	if (ch <= 14) return '2.4GHz';
	if (ch <= 177) return '5GHz';
	return '6GHz';
}

function setInfo(name, info) {
	var el = _ui[name] && _ui[name].info;
	if (!el) return;
	if (!info) { el.textContent = name; return; }
	var parts = [];
	if (info.ssid) parts.push(info.ssid);
	if (info.channel != null) parts.push('channel ' + info.channel);
	if (info.htmode) parts.push(info.htmode);
	if (info.txpower != null) parts.push(info.txpower + ' dBm');
	if (info.mode) parts.push(info.mode);
	el.textContent = name + ': ' + (parts.length ? parts.join(' / ') : '-');
}

function fillRows(name, results) {
	var entry = _ui[name];
	if (!entry) return;
	var table = entry.table;
	while (table.rows.length > 1) table.deleteRow(1);
	var list = (results || []).slice();
	list.sort(function(a, b) {
		return (b.signal == null ? -999 : b.signal) - (a.signal == null ? -999 : a.signal);
	});
	list.forEach(function(r) {
		var tr = E('tr', { 'class': 'tr' });
		[ (r.signal != null ? r.signal + ' dBm' : '-'),
		  r.ssid || '(hidden)',
		  r.channel != null ? r.channel : '-',
		  bandOf(r.channel),
		  r.mode || '-',
		  r.bssid || '-' ].forEach(function(c) {
			tr.appendChild(E('td', { 'class': 'td' }, String(c)));
		});
		table.appendChild(tr);
	});
	if (!list.length) {
		var tr = E('tr', { 'class': 'tr' });
		tr.appendChild(E('td', { 'class': 'td', 'style': 'text-align:center;color:#888', 'colspan': 6 }, 'no AP found'));
		table.appendChild(tr);
	}
}

function scanAll() {
	if (!_devs.length) return Promise.resolve();
	var btn = document.getElementById('chan-refresh-btn');
	if (btn) { btn.disabled = true; btn.textContent = 'scanning...'; }
	return getJSON('/cgi-bin/chan.cgi?scan=1').then(function(res) {
		var sc = (res && res.scan) || {};
		_devs.forEach(function(d) { fillRows(d, sc[d] || []); });
	}).catch(function(e) {
		_devs.forEach(function(d) { fillRows(d, []); });
	}).then(function() {
		if (btn) { btn.disabled = false; btn.textContent = 'Refresh'; }
	});
}

return view.extend({
	load: function() {
		return getJSON('/cgi-bin/chan.cgi').catch(function() { return { devices: {} }; });
	},

	render: function(data) {
		var devices = (data && data.devices) || {};
		_devs = Object.keys(devices).filter(function(n) { return n.indexOf('apcli') !== 0; });
		_info = devices;
		_ui = {};

		var root = E('div', {}, [
			E('h2', {}, _('Channel Analysis')),
			E('p', { 'style': 'color:#666' }, 'MTK closed-source driver edition - scans nearby APs via iwinfo')
		]);

		var btn = E('button', {
			'id': 'chan-refresh-btn',
			'class': 'btn cbi-button cbi-button-action',
			'click': ui.createHandlerFn(this, 'handleScan')
		}, 'Refresh');
		root.appendChild(E('p', {}, [ btn ]));

		if (!_devs.length) {
			root.appendChild(E('p', { 'style': 'color:#c33' }, 'No wireless device found'));
			return root;
		}

		_devs.forEach(function(name) {
			var info = E('p', { 'style': 'font-size:13px;color:#666' }, '...');
			var table = E('table', { 'class': 'table' }, [
				E('tr', { 'class': 'tr table-titles' }, [
					E('th', { 'class': 'th' }, _('Signal')),
					E('th', { 'class': 'th' }, _('SSID')),
					E('th', { 'class': 'th' }, _('Channel')),
					E('th', { 'class': 'th' }, _('Band')),
					E('th', { 'class': 'th' }, _('Mode')),
					E('th', { 'class': 'th' }, _('BSSID'))
				])
			]);
			_ui[name] = { info: info, table: table };
			root.appendChild(E('div', {
				'style': 'margin:16px 0;padding:12px;border:1px solid #ccc;border-radius:6px'
			}, [ E('h3', {}, name), info, table ]));
			setInfo(name, _info[name]);
		});

		window.setTimeout(function() { scanAll(); }, 300);

		return root;
	},

	handleScan: function() {
		return scanAll();
	},

	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
