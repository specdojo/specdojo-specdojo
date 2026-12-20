---
specdojo:
  id: prj-0001:pjr-89bf-dmd-recipe-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:03Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-GRWW
---

# PJR-89BF dmd の recipe と template を作る（データモデル記述）

## 1. 概要

dmd-rulebook の recipe・template は undecided だった。PJR-GRWW で「作る」と決めた（indie の承認、2026-12-20）。rulebook に沿った recipe と template を作り、rulebook の欄をその id に直して、grade で pass にする。

## 2. 入力

- 判断の理由（PJR-GRWW の案）: データモデル記述は手順で迷うため、recipe が役に立つ。章構成の雛形として template も役に立つ。
- 作るまで、rulebook の欄は undecided のまま残す。

## 3. 完了条件

- specdojo-cli に `dmd-recipe`（`docs/ja/specdojo/recipes/`）と `dmd-template`（`docs/ja/specdojo/templates/`）を作る。dmd-rulebook の規則と章構成に沿い、rulebook の規則を recipe で再定義しない。書き方は recipe・template の記述標準と、ready の似た型の recipe・template に合わせる。
- status は draft とする。
- dmd-rulebook の recipe・template の欄を、作った型の id（`specdojo:dmd-recipe`・`specdojo:dmd-template`）に直す。dmd の sample があれば、template の章構成と食い違わないかを確かめ、食い違いは直さずに対応結果に書く。
- 大きさ: 作った 2 件の `wc -c` を対応結果に書く。似た型の recipe・template の大きさを目安にし、大きく超えるときは理由を書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。統合の後にオーケストレーターが 2 件を grade し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
