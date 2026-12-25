---
specdojo:
  id: prj-0001:pjr-733j-weekly-report-unreadable-records
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: QE
  registered_at: "2026-12-24T23:19:55Z"
  derived_from:
    - PJR-MFS4
---

# PJR-733J 記録が読めないときの週次進捗報告の失敗の扱いを確かめる

## 1. 概要

記録が読めず報告を作らずに停止したとき、job run が失敗として残るかを確認していない。初回の報告の前に確かめ、残らなければ Job の定義を見直す

## 2. 入力

- 2026-12-25 の [[prj-0001:pjr-gvmg-tza8-triage-docs]] の照合で、設計の未決の追跡先が無いことが分かり、起票した
- 追跡の元: [[prj-0001:bds-progress-report]] の「記録欠落時の停止」

## 3. 完了条件

- 読めない記録を用意した試行で、報告が作られず、job run の状態がどう残るかを確かめてある。
- 失敗として残らないときは、Job の定義の直し方の案を対応結果に書いてある（保護された設定は書き換えない）。
- 設計の「記録欠落時の停止」の記述を、確かめた結果に合わせてある。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
