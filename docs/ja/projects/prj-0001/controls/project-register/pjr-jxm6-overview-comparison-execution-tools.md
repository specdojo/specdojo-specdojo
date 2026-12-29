---
specdojo:
  id: prj-0001:pjr-jxm6-overview-comparison-execution-tools
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  owner: BA
  registered_at: "2026-12-29T02:52:32Z"
  derived_from:
    - PJR-36QG
---

# PJR-JXM6 概要ガイドの比較表に、agent の実行を管理する道具の行を足す

## 1. 概要

SpecDojo が実行の管理も担うようになったため、同じ層の道具との違いが分かるようにする。0.23.0 に入れる

## 2. 入力

- 調べた結果は PJR-36QG の「実行管理の層を持つ競合」の節（3.25〜3.29）。indie が行を足すことを承認した（2026-12-29）
- 対象は `specdojo-overview-guide` の「既存の道具との関係」（日英）
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 表に、複数の agent の実行を管理する道具の行があり、得意なことと、SpecDojo との使い分けが 1 行で分かる。ほかの行の書き方にそろえる
- 書いた事実は、道具の公式の文書で確かめてあり、確かめた日と URL が対応結果にある。優劣や点数は書かない
- 英語版と翻訳元のハッシュが合っている。対応結果に「CHANGELOG に書く事項」がある
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 事実を確かめて行を足す | BA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
