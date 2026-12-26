---
specdojo:
  id: prj-0001:pjr-7tjr-incomplete-verdict-completion-gate
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T06:33:51Z"
  due_on: "2027-01-05"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-715Z
  commit_type: feat
  commit_scope: exec
---

# PJR-7TJR 後ろに人の確定が無いタスクは、未充足なら完了にしない

## 1. 概要

review の判定が incomplete で後ろに人の確定が無いタスクと、差し戻しの確定用の result があるタスクで、完了の記録を止める

## 2. 入力

- indie の決定（2026-12-26、PJR-715Z）: 案 B
- PJR-GP63 の記録 R2・R6 では、review が incomplete のまま完了を記録していた。R6 は後で人の確定が差し戻した

## 3. 完了条件

- review の判定が `incomplete` のとき、同じ対象の後ろに人の確定のタスクがあれば今のとおり完了を記録でき、無ければ完了を記録せずに止まる。
- 確定用の result が差し戻しのとき、確定のタスクの完了を記録できない。
- 止めた理由に、直す点と、必要なら起票する案内が残る。登録簿の項目は自動では作らない。
- 判定が充足のとき、指摘だけが残るとき、`incomplete` を使わない今までの流れは変わらない。
- 上の場合分けがテストで確かめられている。
- タスク完了の業務受入条件（BAC-05・BAC-06）と関係する仕様・ガイドが、決定のとおりの説明になっている。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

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
