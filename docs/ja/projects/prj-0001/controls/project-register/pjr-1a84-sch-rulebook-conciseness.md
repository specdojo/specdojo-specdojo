---
specdojo:
  id: prj-0001:pjr-1a84-sch-rulebook-conciseness
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T20:53:28Z"
  due_on: null
---

# PJR-1A84 Schedule の rulebook から、生成の仕組みの再掲を外す

## 1. 概要

schedule-design-guide と重なる説明が、正本の食い違いと冗長の原因になっている

## 2. 入力

- 2026-12-18 の採点（kata-regrade-1218c）で needs-work

## 3. 完了条件

- `cli:docs/ja/specdojo/rulebooks/sch-rulebook.md` の記述ガイドのうち、生成の仕組み（approach の導出、`draft` profile の段構成、profile への写像、owner の解決順、書き込み前の検証）の再掲が、`schedule-design-guide` への参照に置き換わり、作成者が宣言すべき規則だけが残っている。
- 生成の仕組みの正本がどこかの説明が、文書の中で食い違わない。
- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.sch-rulebook.yaml` とし、major をすべて直す。minor は同じ箇所か明らかな誤りだけを直す。誤った指摘は直さず理由を書く。
- 外した節を見出しの名前で参照する文書・実装・テストがあれば、参照先を直す。
- 分量を増やして解かない。外した説明は、参照先に同じ情報があることを確かめる。規則・要件・基準の意味、文書 ID・`status`、ほかの文書は変えない。決まりを変えないと解けない指摘は直さず、対応結果に選択肢を書く。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。文書の検査は親の検証で、型の grade は run の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
