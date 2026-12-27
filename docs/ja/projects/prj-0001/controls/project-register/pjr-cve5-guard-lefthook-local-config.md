---
specdojo:
  id: prj-0001:pjr-cve5-guard-lefthook-local-config
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T16:53:53Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-CVE5 lefthook が読むほかの設定ファイルも、agent が変えたら止める

## 1. 概要

lefthook-local.yml などを agent が作ると、runner の commit が中のコマンドを制限の外で実行する。守る名前に加える。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-01（重さ 高）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- オーケストレーターが、一時のリポジトリで再現した

## 3. 完了条件

- lefthook が読む名前（`lefthook-local`・`.lefthook-local`・`lefthook`・`.lefthook`・`.config/lefthook` の各拡張子）を agent が作る・変えると、統合の前に止まる。
- 実物の lefthook で、守った名前のほかに読まれる設定が無いことを確かめ、結果を対応結果に書く。
- 人が置いた手元の設定が起動前からあるだけなら止めない。
- 配布する agent の許可の設定に同じ名前を足す差分の案を書く。
- テストで、作る・変える・起動前からある場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
