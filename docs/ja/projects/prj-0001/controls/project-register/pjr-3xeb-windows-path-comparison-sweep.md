---
specdojo:
  id: prj-0001:pjr-3xeb-windows-path-comparison-sweep
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:18:13Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-WR0Y
  commit_type: fix
  commit_scope: paths
---

# PJR-3XEB 場所を比べる処理が、Windows の短い名前のパスで誤らないかを調べて直す

## 1. 概要

trace touched と同じ、短い名前と長い名前を比べる誤りがほかに無いかを確かめる

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- PJR-WR0Y では trace touched だけを直し、ほかの場所は調べていない

## 3. 完了条件

- `src` で、2 つの場所が同じかどうか、または中にあるかどうかを比べる所をすべて挙げ、Windows の短い名前（8.3 形式）と長い名前が混ざりうるか、片方だけが実体のパスに直されるかを、1 か所ずつ判断して表にしてある（PJR-WR0Y と同じ形）。
- 混ざって誤るものは直す。共通の関数にまとめるときは、Linux・macOS の動き（シンボリックリンクの扱いを含む）を変えない。混ざらないものは変えず、理由を表に書く。
- 直した所は、Windows でなくても誤りを再現できるテスト（差し替えた関数や、場所の表し方が違う 2 つのパス）を足す。Windows の実機での確かめは CI で行い、対応結果に「未確認」と書く。
- 安全の検査（許可された範囲の外への書き込みの拒否など）を緩めない。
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

- 元の項目: [[prj-0001:pjr-wr0y-trace-touched-windows-short-path]] の「残課題」
