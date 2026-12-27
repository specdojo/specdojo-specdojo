---
specdojo:
  id: prj-0002:pjr-tf7k-lp-changelog-release-2026-12-27-second
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: BA
  registered_at: "2026-12-27T14:32:55Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-27T14:35:49Z"
  conclusion: "PR #12 で公開した 2 件を、LP の CHANGELOG の 2026-12-27 の節へ足した"
  derived_from:
    - PJR-8JET
    - PJR-TNN6
  commit_type: docs
  commit_scope: changelog
---

# PJR-TF7K specdojo-lp の PR 12 で公開した変更を CHANGELOG の 2026-12-27 節へ足す

## 1. 概要

PR #12 の本番公開を受け、LP の CHANGELOG の Unreleased にある 2 件を、同じ日の既にある 2026-12-27 の節へ足し、空の Unreleased を残す

## 2. 入力

- PR #12（develop → main）は 2026-12-27（日本時間）に merge commit e67101b7238a1824dad9589a486b517f309f784d で main へ取り込まれた。main と develop（c061ab6）の tree は同じである。
- 公開後の <https://specdojo.org/start/> と <https://specdojo.org/en/start/> を PC とスマートフォンの幅で開き、新しい手順が出ることを確かめた。
- 公開した変更は CHANGELOG の Unreleased にある 2 件（「追加」の環境のタブと、「変更」の 0.22.0 への対応）である。
- 2026-12-27 の節は、同じ日の PR #11 の公開で既にある。節を重ねて作らず、既にある「追加」「変更」の末尾に足す。
- CHANGELOG の更新は specdojo-lp の README の「変更履歴の更新」の決まりに従う。

## 3. 完了条件

- `specdojo-lp:CHANGELOG.md` の `Unreleased` にある公開済みの 2 件を、文と分類（「追加」「変更」）を変えずに、既にある `## 2026-12-27` の節の「追加」「変更」の末尾へ移す。公開済みの範囲は入力の照合の結果を使い、executor は git を流さない。
- `## 2026-12-27` の見出しは 1 つだけとし、もとからある 2 件の文と順は変えない。その上に空の `## Unreleased` を残す。
- 変更してよいのは、LP の `CHANGELOG.md` と本個票の対応結果だけとする。`## 2026-12-25` 以前の節、画面、設定、依存関係、README は変えない。`main` への統合、`git push`、PR の作成は行わない。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。executor は流せなければ `not_run` と記録してよい。
- 変更内容、検証結果、残課題を本個票の対応結果に残す。

## 4. 作業内容

| No  | 作業                                                  | 担当 | 状態 | メモ                                                                 |
| --- | ----------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | PR #12 の公開範囲と `Unreleased` の項目を照合する     | BA   | done | オーケストレーターが照合済み。main と develop の tree が同じ         |
| 2   | 公開済みの 2 件を 2026-12-27 の節へ足し、次の節を残す | BA   | done | 文と分類を変えずに各分類の末尾へ移した                               |
| 3   | 親の検証を通し、対応結果を記録する                    | BA   | done | 対応結果を記録した。親の検証は executor の終了後に runner が実行する |

## 5. 対応結果

- 実施内容: `specdojo-lp:CHANGELOG.md` の `Unreleased` にあった公開済みの 2 件を、文と分類を変えずに、既にある `## 2026-12-27` の節の「追加」「変更」の末尾へ移し、その上に空の `## Unreleased` を残した。公開範囲は「入力」の照合結果を使い、git は実行していない。
- 成果物: `specdojo-lp:CHANGELOG.md`
- 検証: 編集内容の目視で、`## 2026-12-27` の見出しが 1 つで、もとの 2 件の文と順、`## 2026-12-25` 以前の節が変わらないことを確かめた。specdojo-lp の format-check・lint-md・lint-ts・typecheck・build は親の検証で実行する（executor では実行していない）。
- 残課題: なし

## 6. 関連ドキュメント

- [[prj-0002:pjr-8jet-lp-git-init-main]]・[[prj-0002:pjr-tnn6-lp-devcontainer-tab]]: 公開した変更のもとになった項目。
- `specdojo-lp:CHANGELOG.md`: 公開日を記録する対象。
