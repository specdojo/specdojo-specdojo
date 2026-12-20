---
specdojo:
  id: prj-0001:pjr-7w4a-kata-set-maturity-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  owner: DEV
  registered_at: "2026-12-20T01:14:28Z"
  due_on: "2026-12-24"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-MDBW
---

# PJR-7W4A ready の rulebook が ready でない型を引くことを検査で知らせる

## 1. 概要

rulebook の recipe・sample・template の欄が指す型の status を照らし、ready の rulebook が draft などの型を引く組を検査で知らせる。既存の check:kata-column などの検査に足すか、別にするかを決めて実装する。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 警告か失敗かは executor が案を出し、理由を対応結果に書く。今の該当は 4 組（ifx-file・pm-members・tsd・tsd-index）。

## 3. 完了条件

- rulebook の recipe・sample・template の欄が指す型の status を照らし、ready の rulebook が ready でない型を引く組を知らせる検査を、specdojo-cli に足す。既存の `check:kata-column`（`tools/` 配下）に足すか別の検査にするかを決め、理由を個票の対応結果に書く。
- 知らせ方は、今の該当の組（ifx-file・pm-members・tsd・tsd-index）があっても CI と lefthook が止まらないよう、警告とする（失敗にしない）。失敗に切り替える条件の案を対応結果に書く。
- deprecated の rulebook と、欄が `not-needed`・`undecided` のものは対象外とする。
- 検査を足したことと出力の例を、検査の説明のある文書に短く書く。どこに書いたかを対応結果に書く。
- 足した検査のテストを書き、cli で `npm run typecheck`、`npm run lint:ts` と足したテストを通す。`npm test` は親の検証で通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
