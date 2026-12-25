---
specdojo:
  id: prj-0001:pjr-r5g2-dashboard-exclude-deprecated-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T03:26:34Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-0S6X
  commit_type: feat
  commit_scope: dashboard
---

# PJR-R5G2 ダッシュボードの採点の集計から、非推奨の型を外す

## 1. 概要

直さないと決めた非推奨の型が、要修正の件数や最低スコアに残るため、集計から外して件数だけを示す

## 2. 入力

- indie が 2026-12-25 に、この項目を進めることを承認した。変更は `cli` の feature ブランチに入れる
- PJR-0S6X で、型をまとめて採点するときは非推奨の文書を外した。ダッシュボード（`src/dashboard/dashboard.ts`）は保存済みの結果をすべて読み、文書の `status` を見ない

## 3. 完了条件

- ダッシュボードの「Grade」の集計（verdict 別の件数・要再確認・最低スコア・全件の表）に、いま `status: deprecated` の型（`target` が `kata`。YAML の型を含む）の結果が入らない。
- 外した件数が、ダッシュボードの本文に 1 行で分かる。0 件なら何も出さない。日英の文がある。
- 保存済みの採点の結果のファイルは変えない。成果物（`deliverable`）の集計と、文書が見つからない結果の扱いは変わらない。
- 非推奨かどうかの判定は、`grade` の対象の選び方（[[prj-0001:pjr-0s6x-grade-kata-exclude-deprecated]]）と同じ決まりを使い、同じ処理を重ねて持たない。
- 再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 動きの説明がある文書を日英とも合わせ、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と文案を書く。保護された設定は変えない。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 関係する直し: [[prj-0001:pjr-0s6x-grade-kata-exclude-deprecated]]
