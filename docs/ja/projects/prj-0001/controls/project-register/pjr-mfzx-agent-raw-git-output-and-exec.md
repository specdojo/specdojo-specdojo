---
specdojo:
  id: prj-0001:pjr-mfzx-agent-raw-git-output-and-exec
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T16:54:19Z"
  due_on: null
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-MFZX agent に許す素の git から、外部のコマンドの起動とファイルへの出力を外す案を作る

## 1. 概要

配布する許可の設定が、素の git の difftool・-O・--output を通す。読み取りを保ったまま外す設定の差分を作り、indie に見せる。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-02・S-03（重さ 高・中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- 本物の claude の executor で、3 つの手順が通ることを監査の中で確かめてある

## 3. 完了条件

- 監査の S-02 の 3 つの手順が拒まれる許可の設定の案を、claude・opencode・copilot など provider ごとに差分で書いてある。
- 読み取りは `specdojo git --` か、絞った形で今までどおりできる。agent への案内の文も合わせる。
- 案を一時の設定ファイルで試し、拒む形と通る形を対応結果に書く。試せない provider は、試していないと書く。
- 許可の設定そのものは変えず、差分の案にとどめる。反映は indie の承認の後にオーケストレーターが行う。
- PJR-E5GJ の F-07（`npx vitest` などでの任意の実行）が残ることを、設計書のどこに書くかの案がある。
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
