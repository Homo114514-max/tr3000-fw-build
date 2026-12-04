# ksmbd backport patch manifest

| # | file | stable SHA | ver | kind | subject |
|---|---|---|---|---|---|
| 1 | 940-ksmbd-001-wait-for-negotiation-before-receiving-another-pdu.patch | a9039d6c9de5 | 117 | ksmbd | ksmbd: wait for negotiation before receiving another PDU |
| 2 | 940-ksmbd-002-protect-private-extended-attributes.patch | 01bedc2de505 | 117 | ksmbd | ksmbd: protect private extended attributes |
| 3 | 940-ksmbd-003-preserve-access-denied-status-for-copychunk.patch | 2db5dd32df12 | 117 | ksmbd | ksmbd: preserve access denied status for copychunk |
| 4 | 940-ksmbd-004-allow-i-o-on-directory-named-streams.patch | 3857c032e8f6 | 117 | ksmbd | ksmbd: allow I/O on directory named streams |
| 5 | 940-ksmbd-005-fix-durable-handle-v2-default-timeout-units-60-60000.patch | dadb138bf1fc | 117 | ksmbd | ksmbd: fix durable handle v2 default timeout units (60 -> 60000) |
| 6 | 940-ksmbd-006-reject-smb3-1-1-binding-with-mismatched-cipher.patch | 11bbbbbecfff | 117 | ksmbd | ksmbd: reject SMB3.1.1 binding with mismatched cipher |
| 7 | 940-ksmbd-007-fix-off-by-one-rejecting-minimal-copychunk-query-limits-re.patch | c1ae1cea2366 | 117 | ksmbd | ksmbd: fix off-by-one rejecting minimal COPYCHUNK query-limits request |
| 8 | 940-ksmbd-008-return-buffer-too-small-for-short-security-queries.patch | ff2f880f1b5b | 117 | ksmbd | ksmbd: return buffer too small for short security queries |
| 9 | 940-ksmbd-009-handle-empty-query-allocated-ranges-output.patch | 4fde4f17ca55 | 117 | ksmbd | ksmbd: handle empty QUERY_ALLOCATED_RANGES output |
| 10 | 940-ksmbd-010-honor-byte-range-locks-for-zero-data.patch | fc4574db96d3 | 117 | ksmbd | ksmbd: honor byte-range locks for zero data |
| 11 | 940-ksmbd-011-allow-fsctl-set-sparse-without-input-buffer.patch | 9e60add09d36 | 117 | ksmbd | ksmbd: allow FSCTL_SET_SPARSE without input buffer |
| 12 | 940-ksmbd-012-skip-fallocate-for-smb2-create-allocation-size-on-a-stream.patch | 202b29621b69 | 117 | ksmbd | ksmbd: skip fallocate for SMB2_CREATE_ALLOCATION_SIZE on a stream handle |
| 13 | 940-ksmbd-013-report-actual-xattr-value-length-in-stream-enumeration.patch | 9388b837277f | 117 | ksmbd | ksmbd: report actual xattr value length in stream enumeration |
| 14 | 940-ksmbd-014-fix-smb2-byte-range-lock-end-offset.patch | 40f87cc5e2a5 | 117 | ksmbd | ksmbd: fix SMB2 byte-range lock end offset |
| 15 | 940-ksmbd-015-fix-asyncid-zeroed-before-use-in-smb2-lock-cancel-response.patch | e46e51ad4b7f | 117 | ksmbd | ksmbd: fix AsyncId zeroed before use in smb2_lock() cancel response |
| 16 | 940-ksmbd-016-reject-blocking-compound-lock-requests.patch | 1c5fd7b0940b | 117 | ksmbd | ksmbd: reject blocking compound lock requests |
| 17 | 940-ksmbd-017-honor-client-signing-required-in-all-modes.patch | 77d2460f4413 | 117 | ksmbd | ksmbd: honor client signing-required in all modes |
| 18 | 940-ksmbd-018-make-sure-that-passkey-is-not-leaked-on-the-heap-in-user-c.patch | 5b7af697ff52 | 117 | server | smb: server: Make sure that passkey is not leaked on the heap in user_config.c |
| 19 | 940-ksmbd-019-notify-parent-directory-leases-on-child-create.patch | 85ddd1b95018 | 117 | ksmbd | ksmbd: notify parent directory leases on child create |
| 20 | 940-ksmbd-020-free-session-data-in-user-session-c-with-kfree-sensitive.patch | c7bd0a02e5e1 | 117 | server | smb: server: Free session data in user_session.c with kfree_sensitive() |
| 21 | 940-ksmbd-021-enable-tcp-keepalive-for-accepted-connections.patch | bda421c0ef8e | 117 | ksmbd | ksmbd: enable TCP keepalive for accepted connections |
| 22 | 940-ksmbd-022-handle-allocated-range-queries-on-dense-files.patch | 84ea0ab391ad | 117 | ksmbd | ksmbd: handle allocated range queries on dense files |
| 23 | 940-ksmbd-023-accept-share-config-responses-from-ksmbd-tools-before-3-5.patch | daeab6cbbae5 | 117 | ksmbd | ksmbd: accept share config responses from ksmbd-tools before 3.5.3 |
| 24 | 940-ksmbd-024-avoid-restoring-only-in-memory-eof-after-allocation-change.patch | 04abe2050f64 | 117 | ksmbd | ksmbd: avoid restoring only in-memory EOF after allocation change |
| 25 | 940-ksmbd-025-fix-extended-session-security-negotiation-for-raw-ntlmssp.patch | ea2c572da27b | 117 | ksmbd | ksmbd: fix extended session security negotiation for raw NTLMSSP |
| 26 | 940-ksmbd-026-fix-oob-read-and-cross-share-confusion-in-ksmbd-validate-n.patch | 0129f7196a05 | 117 | ksmbd | ksmbd: fix OOB read and cross-share confusion in ksmbd_validate_name_reconnect() |
| 27 | 940-ksmbd-027-fix-overflow-in-dacloffset-bounds-check-in-build-sec-desc.patch | bd92e03122f3 | 117 | ksmbd | ksmbd: fix overflow in dacloffset bounds check in build_sec_desc() |
| 28 | 940-ksmbd-028-fix-parent-dentry-lifetime-in-directory-enumeration.patch | 32934b13b1a6 | 117 | ksmbd | ksmbd: fix parent dentry lifetime in directory enumeration |
| 29 | 940-ksmbd-029-ignore-network-devices-of-other-namespaces.patch | cd27b2436d7f | 117 | ksmbd | ksmbd: ignore network devices of other namespaces |
| 30 | 940-ksmbd-030-preserve-unreadable-named-streams-on-open.patch | f5f6a7052473 | 117 | ksmbd | ksmbd: preserve unreadable named streams on open |
| 31 | 940-ksmbd-031-reserve-space-for-the-utf-16-terminator-in-stream-info.patch | 583ede545a14 | 117 | ksmbd | ksmbd: reserve space for the UTF-16 terminator in stream info |
| 32 | 940-ksmbd-032-return-end-of-file-for-reads-past-a-named-stream-s-data.patch | 605e7c1fa01b | 117 | ksmbd | ksmbd: return end of file for reads past a named stream's data |
| 33 | 940-ksmbd-033-use-u8-for-smb2-oplock-level-values.patch | 15ce03c3e390 | 117 | ksmbd | ksmbd: use u8 for SMB2 oplock level values |
| 34 | 940-ksmbd-034-validate-security-descriptor-offsets-before-pointer-arithm.patch | f2eca58cf5de | 117 | ksmbd | ksmbd: validate security descriptor offsets before pointer arithmetic |
| 35 | 940-ksmbd-035-serialize-directory-emptiness-checks-with-readdir.patch | 5ad61a34963f | 117 | ksmbd | ksmbd: serialize directory emptiness checks with readdir |
| 36 | 940-ksmbd-036-fix-breaking-cnt-leak-on-early-return-in-oplock-break.patch | 51d76b7d4654 | 117 | ksmbd | ksmbd: fix breaking_cnt leak on early return in oplock_break() |
| 37 | 940-ksmbd-037-size-directory-name-conversion-buffer-correctly.patch | e736ee3660ea | 117 | server | smb: server: size directory name conversion buffer correctly |
| 38 | 940-ksmbd-038-deny-access-for-an-empty-dacl-instead-of-granting-the-requ.patch | 0c96f614876e | 117 | ksmbd | ksmbd: deny access for an empty DACL instead of granting the request |
| 39 | 940-ksmbd-039-prevent-stale-data-from-being-written-by-smb2-write-reques.patch | 139e8a3d6edd | 117 | ksmbd | ksmbd: prevent stale data from being written by SMB2 WRITE requests |
| 40 | 940-ksmbd-040-prevent-share-root-removal-through-empty-paths.patch | 007eaa56b06f | 117 | ksmbd | ksmbd: prevent share root removal through empty paths |
| 41 | 940-ksmbd-041-fix-out-of-bounds-read-when-padding-the-final-compound-res.patch | f4d6f211be04 | 117 | ksmbd | ksmbd: fix out-of-bounds read when padding the final compound response |
| 42 | 940-ksmbd-042-verify-transform-sessionid-matches-the-decrypted-header.patch | b150049dffd0 | 117 | ksmbd | ksmbd: verify transform SessionId matches the decrypted header |
| 43 | 940-ksmbd-043-fix-use-after-free-after-a-failed-durable-reconnect.patch | 5078a4e41b29 | 117 | ksmbd | ksmbd: fix use-after-free after a failed durable reconnect |
| 44 | 940-ksmbd-044-fix-session-reference-leak-on-compounded-session-setup.patch | b2d710b12e86 | 117 | ksmbd | ksmbd: fix session reference leak on compounded SESSION_SETUP |
| 45 | 940-ksmbd-045-fix-invalid-pointer-dereference-when-get-inode-acl-fails.patch | 5a04348b4492 | 117 | ksmbd | ksmbd: fix invalid pointer dereference when get_inode_acl() fails |
| 46 | 940-ksmbd-046-use-the-existing-xattr-name-for-a-named-stream.patch | 60269faa9254 | 117 | ksmbd | ksmbd: use the existing xattr name for a named stream |
| 47 | 940-ksmbd-047-fix-named-stream-write-and-eof-handling.patch | dfd163fd06ea | 117 | ksmbd | ksmbd: fix named stream write and EOF handling |
| 48 | 940-ksmbd-048-look-up-stream-size-by-exact-xattr-name.patch | 3f8d70e90a3f | 118 | ksmbd | ksmbd: look up stream size by exact xattr name |
| 49 | 940-ksmbd-049-require-delete-access-for-delete-on-close-opens.patch | cc71e3abb81a | 118 | ksmbd | ksmbd: require DELETE access for delete-on-close opens |
| 50 | 940-ksmbd-050-grant-a-posix-acl-group-entry-only-to-the-group-s-members.patch | cc25a25f20bf | 118 | ksmbd | ksmbd: grant a POSIX ACL group entry only to the group's members |
| 51 | 940-ksmbd-051-revert-fsids-on-durable-reconnect-and-replay-failure.patch | 559711f3182f | 119 | ksmbd | ksmbd: revert fsids on durable reconnect and replay failure |
| 52 | 940-ksmbd-052-enforce-the-read-only-share-flag-when-creating-a-stream.patch | f92cd402cc29 | 119 | ksmbd | ksmbd: enforce the read-only share flag when creating a stream |
| 53 | 940-ksmbd-053-do-not-read-past-the-dacl-in-the-access-denied-debug-messa.patch | 63e00a23557b | 119 | ksmbd | ksmbd: do not read past the DACL in the access denied debug message |
| 54 | 940-ksmbd-054-let-the-owner-read-and-change-the-dacl-when-no-ace-names-i.patch | 188189d00b58 | 119 | ksmbd | ksmbd: let the owner read and change the DACL when no ACE names it |
| 55 | 940-ksmbd-055-fix-link-speed-query-in-fsctl-query-iface-info-ioctl.patch | a25c18e9a869 | 119 | ksmbd | ksmbd: fix link speed query in fsctl_query_iface_info_ioctl() |
| 56 | 940-ksmbd-056-fix-unlocked-ipv6-addr-list-walk-in-fsctl-query-iface-info.patch | cb44bc24abe9 | 119 | ksmbd | ksmbd: fix unlocked IPv6 addr_list walk in fsctl_query_iface_info_ioctl() |
| 57 | 940-ksmbd-057-fix-invalid-next-offset-in-interface-info-replies.patch | ab8d0f6bdd2f | 119 | ksmbd | ksmbd: fix invalid Next offset in interface info replies |
| 58 | 940-ksmbd-058-move-smb-sockaddr-in-and-smb-sockaddr-in6-to-common-smb2pd.patch | a8410262cdd1 | 119 | dep | smb: move smb_sockaddr_in and smb_sockaddr_in6 to common/smb2pdu.h |
| 59 | 940-ksmbd-059-move-create-durable-req-v2-to-common-smb2pdu-h.patch | cf83e63c4025 | 119 | dep | smb: move create_durable_req_v2 to common/smb2pdu.h |
| 60 | 940-ksmbd-060-move-create-durable-handle-reconnect-v2-to-common-smb2pdu.patch | daee84e2c084 | 119 | dep | smb: move create_durable_handle_reconnect_v2 to common/smb2pdu.h |
| 61 | 940-ksmbd-061-move-create-durable-rsp-v2-to-common-smb2pdu-h.patch | 59011b626c0b | 119 | dep | smb: move create_durable_rsp_v2 to common/smb2pdu.h |
| 62 | 940-ksmbd-062-fix-fd-limit-accounting-across-durable-reconnects.patch | 883670dc0b57 | 119 | ksmbd | ksmbd: fix fd_limit accounting across durable reconnects |
| 63 | 940-ksmbd-063-reject-foreign-rpc-pipe-handles-on-ipc-read-and-write.patch | 4133bff4b116 | 119 | ksmbd | ksmbd: reject foreign RPC pipe handles on IPC$ read and write |
| 64 | 940-ksmbd-064-reject-file-attribute-temporary-on-directories.patch | f5e42d88aaf2 | 119 | ksmbd | ksmbd: reject FILE_ATTRIBUTE_TEMPORARY on directories |
| 65 | 940-ksmbd-065-select-crypto-aes.patch | 3a9fe6e471b4 | 119 | ksmbd | ksmbd: select CRYPTO_AES |
| 66 | 940-ksmbd-066-align-durable-reconnect-v2-context-to-8-byte-boundary.patch | 736594dc46d3 | 119 | dep | smb: align durable reconnect v2 context to 8 byte boundary |
| 67 | 940-ksmbd-067-implement-error-handling-for-status-info-length-mismatch-i.patch | a253b48080ac | 120 | ksmbd | ksmbd: implement error handling for STATUS_INFO_LENGTH_MISMATCH in smb server |
| 68 | 940-ksmbd-068-require-nul-terminated-ea-names.patch | 7d875389258f | 120 | ksmbd | ksmbd: require NUL-terminated EA names |
| 69 | 940-ksmbd-069-fix-iface-list-use-after-free-during-server-reset.patch | 77b1955bee3f | 120 | ksmbd | ksmbd: fix iface_list use-after-free during server reset |
| 70 | 940-ksmbd-070-disconnect-on-invalid-encryption-transform-flags.patch | 7846676d94be | 120 | ksmbd | ksmbd: disconnect on invalid encryption transform flags |
| 71 | 940-ksmbd-071-cache-the-resolved-share-path-for-durable-reconnects.patch | 9d303154d332 | 120 | ksmbd | ksmbd: cache the resolved share path for durable reconnects |
| 72 | 940-ksmbd-072-fix-durable-reconnects-for-root-shares.patch | 8cf1a2a40002 | 120 | ksmbd | ksmbd: fix durable reconnects for root shares |
| 73 | 940-ksmbd-073-return-complete-and-aligned-stream-information.patch | 95cc087d9e46 | 120 | ksmbd | ksmbd: return complete and aligned stream information |

## skipped

| stable SHA | ver | kind | subject | reason |
|---|---|---|---|---|
| 22aa24083421 | 119 | dep | smb: move some duplicate definitions to common/smb2pdu.h | hunk 2 @-180 failed |
| 71f6aee8992f | 119 | ksmbd | ksmbd: report IPv4 and IPv6 addresses independently in iface query | hunk 3 @-8220 failed |
