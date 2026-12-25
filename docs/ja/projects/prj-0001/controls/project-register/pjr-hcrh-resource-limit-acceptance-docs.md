---
specdojo:
  id: prj-0001:pjr-hcrh-resource-limit-acceptance-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:04:35Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-PV38
  commit_type: docs
  commit_scope: product
---

# PJR-HCRH 実行資源の受入値を「設定した上限のとおりに動くこと」にする

## 1. 概要

V-13・V-14 の受入値を設定値とする決定を仕様に反映し、足りないテストを洗い出す

## 2. 入力

- indie の決定（2026-12-26、PJR-PV38）: 固定の秒数や本数は決めず、設定した上限のとおりに止まる・待つことを合格の条件にする
- 材料は PJR-MY8Z の対応結果の「PJR-PV38 タスク実行の資源制約の受入値」。antigravity だけ時間の上限が無い

## 3. 完了条件

- タスク実行のシステム機能仕様の「実行資源と測定可能な受入制約」・V-13・V-14・「未決事項」が、決定に合わせて直っている。
- V-13・V-14 の条件ごとに、証跡になるテストの名前を対応付ける。足りない条件があれば、テストを足す。
- antigravity の時間の上限を足す設定の案を、値の根拠とともに対応結果に書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば `docs/en` も同じ内容に直し、翻訳元のハッシュを更新する。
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

- 元の項目: [[prj-0001:pjr-pv38-task-execution-resource-acceptance]]
