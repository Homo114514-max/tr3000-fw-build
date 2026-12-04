# ksmbd backport to kernel 6.12.116

Backport of ksmbd fixes from stable linux-6.12.117 .. 6.12.120 onto the
ImmortalWrt/MTK (chasey-dev 25.12) tree, **without** upgrading the kernel.

- Base kernel: 6.12.116 (`kernel-6.12-116` pins version + tarball hash)
- Patches are copied by the workflow into
  `source/target/linux/generic/pending-6.12/` and applied last
  (prefix `940-`, after the existing `900-net-ag71xx` / `920-mangle_bootargs`).
- `target/linux/mediatek/patches-6.12` is NOT touched.
- ksmbd-tools: 3.5.7.

Patch order = stable commit order (oldest first): 6.12.117 → 6.12.119,
and inside each release oldest commit first.

Skipped (see `skipped.json` in the build artifact / report):

| stable SHA | subject | reason |
|---|---|---|
| 22aa24083421 | smb: move some duplicate definitions to common/smb2pdu.h | dependency move, client header context differs on 6.12.116 |
| 71f6aee8992f | ksmbd: report IPv4 and IPv6 addresses independently in iface query | needs the above dependency |

Everything else from the `ksmbd:` / `smb: server:` / `Stable-dep-of: ksmbd`
subjects in 6.12.117..6.12.120 is included.
