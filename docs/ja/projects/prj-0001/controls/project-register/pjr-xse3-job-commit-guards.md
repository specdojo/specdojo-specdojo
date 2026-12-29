---
specdojo:
  id: prj-0001:pjr-xse3-job-commit-guards
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T07:07:05Z"
  due_on: "2026-12-30"
---

# PJR-XSE3 job の commit の前にも、範囲・ready・設定の変化を確かめる

## 1. 概要

worktree で流す job は、agent の成果を commit する直前に、範囲の外の変更・ready への昇格・設定の変化の比べ直しを行わない。登録簿の項目の実行と同じ確かめを足し、要件・仕様・設計を合わせる。

## 2. 入力

- indie の承認（2026-12-29）。要件の範囲を狭めたり例外にしたりせず、実装をそろえる。見つけたのは PJR-B2VZ の照合（仕様の `Q-05`、設計の「未決事項」）。
- commit は `cli:src/exec/run/job.ts` の `commitJobPaths` で、成果と review の結果の 2 回ある。登録簿の実行の確かめは `cli:src/exec/worktree-ops-commit.ts` と `cli:src/exec/run/register-inplace-guards.ts` にある。同じ処理を使い、判定を 2 つ持たない。
- job には、成果を書いてよい場所の宣言がある。job の種類（command・agent の task・採点）ごとに、何を範囲の外とするかを、宣言と今の動きから決める。今、正しく動いている job を止めない。
- 決めきれない範囲があれば、推測で決めず、対応結果に選択肢と影響を書く。

## 3. 完了条件

- worktree で流す job で、範囲の外の変更・`ready` への昇格・設定の変化のどれかがあると、commit の前に止まる。理由と対象が job の実行の記録と標準エラーに残る
- prj-0001 にある job（採点・登録簿の夜間の実行・棚卸し）の正常な動きを再現したテストが通る
- 要件・仕様・設計の「一部」と `Q-05`・「未決事項」が、実装に合わせて直っている。公開文書には、未修正の穴の再現の手順を書かない
- 変更履歴に書く文案が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                               | 担当 | 状態 | メモ |
| --- | ---------------------------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:src/exec/run/job.ts` に確かめを足し、`cli:tests/src/exec/run/` にテストを足す | DEV  | open | -    |
| 2   | `cli:docs/ja/product/` の要件・仕様・設計を合わせる                                | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
