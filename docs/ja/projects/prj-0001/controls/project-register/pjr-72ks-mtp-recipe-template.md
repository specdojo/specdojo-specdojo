---
specdojo:
  id: prj-0001:pjr-72ks-mtp-recipe-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:17:34Z"
  due_on: "2026-12-24"
  block_reason: "executor reported incomplete: mtp-recipe と mtp-template を作り、mtp-rulebook の欄を直し、個票を更新した。lint:md・lint:fm・validate:schema は通過。check:kata-column は生成物 deliverables-reference.md が古いと報告し、再生成コマンドが承認待ちで実行できなかっ…"
  derived_from:
    - PJR-GRWW
---

# PJR-72KS mtp の recipe と template を作る（移行計画）

## 1. 概要

mtp-rulebook の recipe・template は undecided だった。PJR-GRWW で「作る」と決めた（indie の承認、2026-12-20）。rulebook に沿った recipe と template を作り、rulebook の欄をその id に直して、grade で pass にする。

## 2. 入力

- 判断の理由（PJR-GRWW の案）: 移行計画の作り方に手順が要る。章構成の雛形として template も役に立つ。
- 作るまで、rulebook の欄は undecided のまま残す。

## 3. 完了条件

- specdojo-cli に `mtp-recipe`（`docs/ja/specdojo/recipes/`）と `mtp-template`（`docs/ja/specdojo/templates/`）を作る。mtp-rulebook の規則と章構成に沿い、rulebook の規則を recipe で再定義しない。書き方は recipe・template の記述標準と、ready の似た型の recipe・template に合わせる。
- status は draft とする。
- mtp-rulebook の recipe・template の欄を、作った型の id（`specdojo:mtp-recipe`・`specdojo:mtp-template`）に直す。mtp の sample があれば、template の章構成と食い違わないかを確かめ、食い違いは直さずに対応結果に書く。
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
