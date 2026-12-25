---
specdojo:
  id: prj-0001:pjr-80x9-cdsd-sample-product-sales-status
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T15:17:50Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-V3KD
  commit_type: docs
  commit_scope: samples
---

# PJR-80X9 cdsd-sample の商品台帳に、ほかの完成例が使う販売状態を足す

## 1. 概要

bps-sample などが商品台帳から引く販売状態が、商品台帳の定義に無いのを直す

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- PJR-V3KD の executor が見つけた、完成例どうしの差

## 3. 完了条件

- `cdsd-sample` の商品台帳の「主な内容」に、`bps-sample`・`uis-sample`・`bds-sample` が使っている販売状態がある。値と意味は、これらの完成例に書いてあるものだけを使う。
- 商品台帳の項目を使うほかの完成例と、名前・値・意味が食い違わない。食い違いを見つけたら、直すか、判断が要るものとして書く。
- 型（rulebook・recipe・template）は変えない。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。
- 日本語を直した文書に英訳があれば `docs/en` も同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-v3kd-bds-sample-list-unsold-products]] の「残課題」
