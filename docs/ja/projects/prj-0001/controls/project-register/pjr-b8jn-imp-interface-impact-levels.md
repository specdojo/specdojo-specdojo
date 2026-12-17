---
specdojo:
  id: prj-0001:pjr-b8jn-imp-interface-impact-levels
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:25:58Z"
  due_on: null
---

# PJR-B8JN 影響調査（I/F）の型で、観点ごとの影響度の条件を決める

## 1. 概要

採点で needs-work になった、3 観点の高・中・低の条件の混在を直す

## 2. 入力

- 2026-12-18 の採点（kata-regrade-1218）で 89 点・major 1 件

## 3. 完了条件

- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md` の「影響分析サマリ」で、契約互換性・障害波及・連携先調整の 3 観点それぞれに、高・中・低の条件が表で決まっている。どの組み合わせでも判定が 1 つに決まり、最大値の規則を再現できる。
- 次の場合の判定が読み取れる: 既存の互換性を保つが連携先の改修が要る場合、連携は続くが誤った値が波及する場合。
- 条件は `imp-interface-sample` の表と判定に合わせる。sample の判定は変えない。食い違いがあれば、どちらを直すべきかの案を対応結果に書く。
- 3 観点・最大値の規則・章と列の名前・文書 ID・`status` は変えない。ほかの `imp-*` は変えない。`CHANGELOG.md`・依存・`package.json` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。
- 直す根拠の指摘は `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.imp-interface-rulebook.yaml` にある。major を直し、minor は同じ箇所か明らかな誤りだけを直す。
- 文書の検査は親の検証で確かめる。型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
