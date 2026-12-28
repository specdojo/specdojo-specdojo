---
specdojo:
  id: prj-0001:pjr-xzmx-authoring-standards-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:15:14Z"
  due_on: "2026-12-30"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/next-0230: docs/en/specdojo/references/deliverables-reference.md, …"
  derived_from:
    - PJR-AP37
---

# PJR-XZMX 書き方の標準を、見直しの指摘に合わせて直す

## 1. 概要

利用者のリポジトリに無いコマンドや指示書への参照、数え方の分からない決まりなどを直し、書き方の標準を確定できる状態にする。

## 2. 入力

- 由来は PJR-AP37 の対応結果の S-2・S-3・G-1〜G-3・Sa-2〜Sa-5・T-1〜T-5。入れる版は 0.23.0
- 決めること（S-1 の章の名前、Sa-1 の表の前の 1 文）は indie の判断を待つため、この項目では変えない
- オーケストレーターが 2026-12-28 に 0.22.2 の配布物で確かめた。新しく導入したリポジトリに `validate:schema:yaml` は無く、`sample.instructions.md` も配布物に無い

## 3. 完了条件

- 指摘 14 件が、由来の項目の案に沿って直っている。案と違う直し方にしたものと、直さないほうがよいと判断したものは、理由を対応結果に書いてある
- G-1 は、件数を文書の数で数えると書き、`schedule-design-guide` も合わせてある。Philosophy 記述標準の同じ文もそろえてある
- 標準・ガイドが挙げるコマンドは、利用者のリポジトリで動く形になっている
- Sa-4 のファイル名と、T-2・T-3 の雛形を変えるときは、参照する文書・コード・テストも合わせてある。`sample` の宣言を足すとき（Sa-5）は、`catalog validate` の警告が減ったことを確かめてある
- S-1 と Sa-1 に当たる文は変えていない
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
