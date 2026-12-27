---
specdojo:
  id: prj-0001:pjr-zxbd-grade-size-metric-subject-chapters
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T20:38:56Z"
  due_on: null
  block_reason: "executor reported incomplete: guide・reference・standard で、検証や承認を主題とする章を文書の運用・検証の章と数えないようにし、テスト・説明文書・個票を更新した。127 件の比較で判定が変わったのは exec-outcome-guide だけ（major → なし）。rm が許可されておらず、一時ファイル cli:tests/tmp-zxbd-i…"
  commit_type: fix
  commit_scope: grade
---

# PJR-ZXBD 採点の大きさの指標が、検証を主題にした章を文書の運用の章と数えないようにする

## 1. 概要

exec-outcome-guide が、主題の「検証」の見出しだけで毎回 needs-work になる。

## 2. 入力

- 由来: 採点 `gd-night-1228`（2026-12-28）。`exec-outcome-guide` は、4 回続けてこの指標だけで `needs-work` になっている
- この文書の主題は、run の検証結果の判定である。見出し「検証結果の判定」「reporter の再開と親検証」が、cli の `src/grade/size-metrics.ts` の見出しの判定に当たり、文書そのものの運用・検証の章と数えられている
- 前に似た誤りを直した項目: PJR-PNJ3（template の本体の見出し）
- 入れる版: 0.23.0

## 3. 完了条件

- 文書の主題として検証や運用を説明する章を、文書そのものの運用・検証の章と数えない。見分け方の案を比べ、選んだ理由を対応結果に書く。
- 文書そのものの更新・確認・検証を長く書いた章は、今までどおり数える。
- 今ある guide・reference・standard の全件で、直す前と後の判定の違いを一覧にし、意図しない変化が無いことを確かめてある。
- `exec-outcome-guide` の本文は変えない。
- テストで、両方の場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
