---
specdojo:
  id: prj-0002:pjr-e1mz-lp-changelog-release-2026-12-27
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: BA
  registered_at: "2026-12-27T07:30:20Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-FWT7
  commit_type: docs
  commit_scope: changelog
---

# PJR-E1MZ specdojo-lp の公開済み変更を CHANGELOG の 2026-12-27 節へ移す

## 1. 概要

PR #11 の本番公開を受け、LP の CHANGELOG の Unreleased にある 2 件を 2026-12-27 の節へ移し、次の Unreleased を残す

## 2. 入力

- PR #11（develop → main）は 2026-12-27T06:27:22Z に merge commit c87372537f23d87005633f5b46a7b45b744f91fe で main へ取り込まれた。main と develop（2c4c743）の tree は同じ（0dca83494c）である。
- main の Workers Builds（Workers Builds: specdojo-lp）は 2026-12-27T06:28:39Z に success で完了し、<https://specdojo.org/> の日英 6 ページの表示を PC とスマートフォンの幅で確かめた。公開日は日本時間の 2026-12-27 とする。
- 公開した変更は CHANGELOG の Unreleased にある 2 件（「追加」の `/start/`・`/compare/` のページと、「変更」のトップページを短くしたこと）である。
- CHANGELOG の更新は specdojo-lp の README の「変更履歴の更新」の決まりに従う。

## 3. 完了条件

- `specdojo-lp:CHANGELOG.md` の `Unreleased` にある公開済みの 2 件を、文と分類（「追加」「変更」）を変えずに `## 2026-12-27` の節へ移す。公開済みの範囲は入力の照合の結果を使い、executor は git を流さない。
- `## 2026-12-27` の節は `## 2026-12-25` の節より上に置き、その上に空の `## Unreleased` を残す。
- 変更してよいのは、LP の `CHANGELOG.md` と本個票の対応結果だけとする。`## 2026-12-25` 以前の節、画面、設定、依存関係、README は変えない。`main` への統合、`git push`、PR の作成は行わない。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。executor は流せなければ `not_run` と記録してよい。
- 変更内容、検証結果、残課題を本個票の対応結果に残す。

## 4. 作業内容

| No  | 作業                                                  | 担当 | 状態 | メモ                                                         |
| --- | ----------------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | PR #11 の公開範囲と `Unreleased` の項目を照合する     | BA   | done | オーケストレーターが照合済み。main と develop の tree が同じ |
| 2   | 公開済みの 2 件を 2026-12-27 の節へ移し、次の節を残す | BA   | open |                                                              |
| 3   | 親の検証を通し、対応結果を記録する                    | BA   | open |                                                              |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0002:pjr-fwt7-lp-split-pages]]: 公開した変更のもとになった項目。
- `specdojo-lp:CHANGELOG.md`: 公開日を記録する対象。
