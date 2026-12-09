---
specdojo:
  id: prj-0002:pjr-b3w9-exec-defaults
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: OPS
  registered_at: "2026-10-11T09:20:10Z"
  completed_at: "2026-12-09T15:29:07Z"
  conclusion: prj-0002 の run で specdojo-lp の検証を親の検証として流し、本体の要らない検証を外した。PJR-RF1S の run で確かめ、運用メモを直した
---

# PJR-B3W9 prj-0002 の run の親の検証を、specdojo-lp の検証と prj-0002 の作業に合わせる

## 1. 概要

specdojo.config.json の prj-0002 の run に、specdojo-lp で流す親の検証を足し、要らない本体の検証を外す。CLI の起動方法は prj-0001 の PJR-37Z0 へ切り出した

CLI の起動方法（本体の checkout で `npx specdojo` が、その checkout の dist を使わない件）は本体の課題のため、prj-0001 の PJR-37Z0 へ切り出した（indie の判断、2026-11-29）。

## 2. 完了条件

- `.specdojo/specdojo.config.json` の `projects.prj-0002.run` に、indie が承認した `parent_validations`（specdojo-lp で流す検証）と `parent_validations_exclude` を書く。共有の `.specdojo/exec-defaults.yaml` は変えない。
- 設定は保護された設定のため、indie の承認のもと specdojo-orchestrator が `feature/prj-0002/<topic>` で直し、develop へ `--no-ff` で取り込む。
- `exec run --register --dry-run` が設定のエラーなく通り、統合の後に prj-0002 の項目を 1 件 `exec run --register` で流して、specdojo-lp の検証が親の検証として流れることを確かめる。
- 運用メモの「止まったときの再開」の、LP の検査を `requires_human` で記録する回避策を、設定の後の動きに合わせて書き直す。

## 3. 作業内容

| No  | 作業                                                                                                                                                                                                 | 担当                  | 状態 | メモ                                                                                                                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `projects.prj-0002.run.parent_validations` に specdojo-lp の 5 件（format-check・lint-md・lint-ts・typecheck・build）を書く                                                                          | specdojo-orchestrator | done | 旧リポジトリの f359c66e4b（2026-11-29、indie の承認）を、移動の 90e66a5f で引き継いだ                                                                                                                |
| 2   | `parent_validations_exclude` で、cli の 7 件（lint-ts・lint-md-changed・lint-fm-changed・lint-mermaid・lint-d2・test-docs・validate-schema）と vscode の 3 件（typecheck・lint-ts・test-unit）を外す | specdojo-orchestrator | done | prj-0001 の PJR-S3PZ の移動で 90e66a5f に書き、indie が 2026-12-09 に承認の範囲と認めた。cli の test-integration・typecheck・test-unit は `commit_hook_skips` が参照するため残す（パスで飛ばされる） |
| 3   | `exec run --register --dry-run` が設定のエラーなく通ることを確かめる                                                                                                                                 | specdojo-orchestrator | done | 2026-12-09 に確かめた                                                                                                                                                                                |
| 4   | prj-0002 の項目を 1 件流し、specdojo-lp の検証が親の検証として流れることを確かめる                                                                                                                   | specdojo-orchestrator | done | PJR-RF1S の run（2026-12-10）で specdojo-lp の 5 件が親の検証として流れて passed。途中で prj-0001 の PJR-AP0P の修正を待った                                                                         |
| 5   | 運用メモの「止まったときの再開」を、設定の後の動きに合わせて書き直す                                                                                                                                 | specdojo-orchestrator | done | 0b89c150（feature/prj-0002/playbook-lp-parent-validations、4cd65350 で develop へ統合）                                                                                                              |

## 4. 対応結果

- 設定: `projects.prj-0002.run` に、specdojo-lp の `parent_validations` 5 件（format-check・lint-md・lint-ts・typecheck・build）と、`parent_validations_exclude` 10 件（cli の lint-ts・lint-md-changed・lint-fm-changed・lint-mermaid・lint-d2・test-docs・validate-schema、vscode の typecheck・lint-ts・test-unit）を書いた。共有の `.specdojo/exec-defaults.yaml` は変えていない。cli の test-integration・typecheck・test-unit は `commit_hook_skips` が参照するため残し、パスで飛ばされる（RF1S の run で `not_applicable`）。
- 完了条件との違い: 設定は `feature/prj-0002/<topic>` を通さず、prj-0001:PJR-S3PZ の移動の commit（90e66a5f）で develop に直接入った。範囲は indie が 2026-12-09 に承認の範囲と認めた。
- 確かめ: `exec run --register --dry-run` は設定のエラーなく通った（2026-12-09）。PJR-RF1S の run（2026-12-10）で、specdojo-lp の 5 件が親の検証として流れて passed になり、specdojo-lp の `develop` へ統合された。executor が LP の検査を `not_run` と記録しても runner は止まらなかった。
- 運用メモ: 「止まったときの再開」から 11/29 の回避策を外し、RF1S で起きた止まり方を書いた。「close の前の確かめ方」と「登録簿項目の完了条件の書き方」も合わせて直した（0b89c150、4cd65350 で統合）。
- 残課題: なし。

## 5. 関連ドキュメント

- [[prj-0002:pjr-rf1s-cspe-japanese-name]]: 親の検証が流れることを確かめた run
- [[prj-0002:pm-orchestrator-playbook]]: 書き直した運用メモ
