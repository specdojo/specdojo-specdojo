---
specdojo:
  id: prj-0001:pjr-w1db-release-v0-15-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-09T13:36:55Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-09T21:55:39Z"
  conclusion: specdojo 0.15.1・docs-site 0.10.1・docs-lint 0.7.1 を公開した
  derived_from:
    - PJR-ZW0K
---

# PJR-W1DB v0.15.1 を公開する

## 1. 概要

0.15.0 以降に close した項目（A9S4・C9ST・D209・H3WP・J6YD・30W3・4FZY ほか）を v0.15.1 として specdojo-cli から公開する。docs-lint 0.7.1・docs-site 0.10.1 も上げる

## 2. 入力

- 利用者の判断（2026-12-09）: 0.15.1 を今すぐ公開する
- 範囲: v0.15.0 のタグ（2026-12-08T11:44:04Z）の後に close された 12 件。CHANGELOG の文案があるのは A9S4・C9ST・D209・H3WP・J6YD・30W3・4FZY の 7 件
- 手順は skill prj-0001-release。タグ・main・npm の公開の承認は利用者が行う。develop の push はオーケストレーターが guarded-push で範囲を示し承認を得て送る

## 3. 完了条件

- specdojo 0.15.1・`@specdojo/docs-site` 0.10.1・`@specdojo/docs-lint` 0.7.1 が npm の latest になり、provenance が付いている。
- specdojo-cli の main に PR #1 が merge され、タグ `v0.15.1`・`docs-site-v0.10.1`・`docs-lint-v0.7.1` が merge commit を指している。
- 文書サイトの deploy（`v0.15.1`）が成功している。
- npm から入れた 0.15.1 が空のリポジトリで動く（`config init`・`register add --dry-run`・`doctor`）。

## 4. 作業内容

| No  | 作業                                                  | 担当                  | 状態 | メモ                                     |
| --- | ----------------------------------------------------- | --------------------- | ---- | ---------------------------------------- |
| 1   | CHANGELOG・版・`check:release`・tarball の確かめ      | specdojo-orchestrator | done | cli `8ad3217`・`1cc5018`                 |
| 2   | develop の push と PR #1 の CI                        | specdojo-orchestrator | done | Windows の失敗は PJR-3CTY・AP0P で直した |
| 3   | `publish.mjs` の実行と npm の 2FA 承認                | indie                 | done | 2026-12-10                               |
| 4   | npm の latest・provenance・タグ・deploy・導入の確かめ | specdojo-orchestrator | done | 対応結果を参照                           |

## 5. 対応結果

- 範囲: v0.15.0 のタグ（2026-12-08T11:44:04Z）の後に close した 12 件。CHANGELOG の文案は A9S4・C9ST・D209・H3WP・J6YD・30W3・4FZY の 7 件から集め、FCFT・VC41（handoff）・HCGS（question）・NTFS（記録の移行）・JSEY（確かめ）は文案なし。
- 版: specdojo 0.15.1・`@specdojo/docs-lint` 0.7.1・`@specdojo/docs-site` 0.10.1（cli `8ad3217`、`feature/release-v0.15.1` を develop へ `1cc5018` で取り込み）。
- `npm run check:release`: 静的な検査 10 段とテスト 6458 件（431 ファイル）が通った。`npm audit --omit=dev --audit-level=high` は 0 件。1 回目は PR の本文ファイルの素の URL（MD034）で止まり、直して流し直した。
- tarball: 空のリポジトリへ `npm install --save-dev` し、`init --yes --provider claude --no-tmux`・`register add`・`doctor` が通った。WSL と tarball での `exec run --register` は、この環境に WSL と agent の認証が無いため確かめていない。
- 2026-12-09: 利用者の承認で cli の develop（`208f010..1cc5018`、31 件）を `guarded-push` で送った。PR の本文は cli の `tmp/release-v0.15.1-pr.md`。公開（`publish.mjs`・npm の承認）は利用者が行う。
- 2026-12-10: 利用者が `publish.mjs` を流し、npm の 2FA で承認した。PR #1 は main へ merge commit `0e081d1` で入り、タグ 3 本が同じ commit を指す。npm の latest は specdojo 0.15.1・docs-site 0.10.1・docs-lint 0.7.1 で、specdojo 0.15.1 の provenance（SLSA v1）を確かめた。`deploy.yml`（`v0.15.1`）は success。npm から 0.15.1 を空のリポジトリへ入れ、`--version`・`config init`・`register add --dry-run`・`doctor` が通った。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
