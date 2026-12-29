---
specdojo:
  id: prj-0001:pjr-xse3-job-commit-guards
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T07:07:05Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T08:00:24Z"
  conclusion: worktree で流す job が、commit の前に範囲・ready への昇格・Git の設定の変化を確かめて止まるようにした。既存のファイルの変更を範囲で絞ることは、動いている job が止まるため行わず、統合の前の review で確かめる。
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

| No  | 作業                                                                               | 担当 | 状態 | メモ                                                                                                                                                                                                                           |
| --- | ---------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `cli:src/exec/run/job.ts` に確かめを足し、`cli:tests/src/exec/run/` にテストを足す | DEV  | done | 確かめは `cli:src/exec/run/job-commit-guards.ts`、範囲の判定は `cli:src/exec/worktree-ops-commit.ts` の `jobOutputOutOfScope`。テストは `cli:tests/src/exec/run/job-commit-guards.integration.test.ts`。テストは親の検証で流す |
| 2   | `cli:docs/ja/product/` の要件・仕様・設計を合わせる                                | ARC  | done | 要件の `nfr-sec-010` の範囲の注記、仕様の「守りの一覧」と `V-06`・`V-09`・`V-10`、設計の対応表（「一部」を「あり」）を直し、`Q-05` と「未決事項」を閉じた。exec設定ガイド（日英）も合わせた                                    |

## 5. 対応結果

### 5.1. 実施内容

- worktree で流す job の親が、job の出力を commit する前に、Git の設定の比べ直し（`G-13`）、commit の範囲（`G-11`）、`ready` への昇格（`G-12`）を、この順で確かめるようにした。review の記録の commit の前にも `G-13` と `G-12` を確かめる。止めたときは、理由と対象を標準エラーと `job-run.json` の最後の試行の `reason` に残し、commit せずに worktree を残す。
- 判定は、worktree の commit と in-place の commit が使う関数（新規ファイルの置き場の判定、`readyPromotedPaths`、`assertGitConfigUnchangedSinceRunStart`）をそのまま使い、job 用の判定を別に持たない。範囲は、親が起動の前に読んだ Job 定義から決める。worktree の中の `job-run.json` は job が書き換えられるため使わない。
- job の出力の review が review の記録のほかを変えたときの動き（その変更を commit に入れず、verdict を `changed-during-review` にして統合しない）は変えていない。理由の文を `commit-scope: integration blocked; paths=...` の形にそろえ、標準エラーにも出すようにした。

### 5.2. job の種類ごとの範囲

prj-0001 の Job 定義を読むと、`task.paths` は「書いてよい場所」だけでなく「調べる対象」も指している（`job-grade-kata` は `cli:` の型を宣言し、結果は project の `execution/grade/results/` に書く。`job-night-approved-register` と `job-register-sweep` は宣言が無い）。そのため、宣言を許可リストにすると、今動いている job が止まる。次のとおり決めた。

| 種類（`task.mode`）       | 範囲の外とするもの                                                                                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`（採点を含む）   | 登録簿の edit と同じ置き場・実行記録の下・`task.paths` が宣言する project のパスの下の、どれにも当たらない新規ファイル。コマンドが起動した run の実行記録は出力として扱う |
| `edit`（agent の task）   | `command` と同じ。加えて、ほかの run の実行記録の変更                                                                                                                     |
| `review`（agent の task） | その run の実行記録のほかの、すべての変更                                                                                                                                 |

- `tmp/` と、作り直せる生成物は、登録簿の in-place の確かめと同じく判定しない。
- `ready` への昇格では、run の plan・result（`ready` で生成される）と `generated` の下の派生ビューを判定しない。

### 5.3. 決めきれなかった範囲（選択肢と影響）

- `command` と `edit` の job で、追跡済みのファイルの変更を範囲で絞るか。今回は絞っていない（登録簿の edit と同じ除外リスト）。
  - 案 A（今回の実装）: 絞らない。動いている job は止まらない。宣言の外の既存ファイルの変更は、統合の前の review で確かめる。
  - 案 B: `task.paths`・`targets` を許可リストにする。範囲は狭くなるが、prj-0001 の採点・登録簿の夜間の実行・棚卸し・週報の job は、宣言を書き直すまで止まる。Job 定義に「書いてよい場所」を表す欄を別に足す設計が先に要る。
- `review` の mode の agent の job は、prj-0001 に実例が無い。要件 `nfr-sec-010`（すべての review は許可リスト）に合わせ、その run の実行記録だけを範囲の中にした。review の job が成果物を書く運用をしている project があれば、その job は止まる。
- job の commit は、今も `tmp/` の下の変更を commit に含める（今回は commit の対象を変えていない）。worktree の commit は `tmp/` を含めない。そろえるかは別に決める。

### 5.4. 変更履歴に書く文案

「移行の注意」に足す文案:

```text
- worktree で流す job（`task.review` を宣言した job と、`--worktree` で起動した job）は、job の出力を commit する前に、範囲の外の変更・`ready` への昇格・Git の設定の変化を確かめ、あれば commit せずに止まります。止めた理由は、標準エラーと job run の記録（`job-run.json` の最後の試行の `reason`）に残ります。`command` と `edit` の job が、リポジトリに無かった最上位のディレクトリへ新しいファイルを書く場合は、Job 定義の `task.paths` にそのパスを書いてください。`review` の job は、その run の実行記録のほかを変えると止まります（PJR-XSE3）。
```

「変更」に足す文案:

```text
- job の出力の review が review の記録のほかを変えたときの理由の文が、`commit-scope: integration blocked; paths=<対象パス>; <件数> non-target changes (worktree kept)` になり、標準エラーにも出ます。動き（その変更を commit に入れず、統合しない）は変わりません（PJR-XSE3）。
```

### 5.5. 成果物

- 実装: `cli:src/exec/run/job-commit-guards.ts`（新規）、`cli:src/exec/run/job.ts`、`cli:src/exec/worktree-ops-commit.ts`、`cli:src/exec/worktree-ops.ts`
- テスト: `cli:tests/src/exec/run/job-commit-guards.integration.test.ts`（新規）。採点・登録簿の夜間の実行・棚卸し・週報の job の出力で止まらないことと、範囲の外・昇格・設定の変化で止まり、記録が残ることを確かめる
- 文書: `cli:docs/ja/product/060-non-functional-requirements/nfr-security-safety.md`、`cli:docs/ja/product/010-business-specs/050-system-functions/sf-execution-guard.md`、`cli:docs/ja/product/040-system-design/sysd-execution-security.md`、`cli:docs/ja/specdojo/guides/exec-config-guide.md`、`cli:docs/en/specdojo/guides/exec-config-guide.md`

### 5.6. 残課題

- テストと検査は親の検証で確かめる。executor は流していない。
- 「決めきれなかった範囲」の 3 点は、PO と ARC の判断を待つ。

## 6. 関連ドキュメント

- [[sf-execution-guard|システム化機能（実行の守り）]]: 守りの一覧と受入観点。`Q-05` を閉じた
- [[sysd-execution-security|実行の守りの設計]]: 対応表と「未決事項」
- [[nfr-security-safety|機密性・安全性要件]]: `nfr-sec-005`・`nfr-sec-010`・`nfr-sec-013`
- [[specdojo:exec-config-guide|exec設定ガイド]]: commit の範囲と、比べ直す時点の細目
