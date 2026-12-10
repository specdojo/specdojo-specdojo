---
specdojo:
  id: prj-0001:pjr-8fg8-catalog-evidence-refs-implementation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T12:03:47Z"
  completed_at: "2026-12-10T22:12:51Z"
  conclusion: re-export を指す 56 件の参照を処理の本体へ替え、catalog validate の re-export の警告は 0 件。baseline が無いため trace confirm の対象は無い
  derived_from:
    - PJR-4FZY
---

# PJR-8FG8 カタログの evidence_refs の re-export の参照を処理の本体へ替える

## 1. 概要

SOL-06。カタログの evidence_refs が指す re-export（src/exec/exec.ts など）65 件を処理の本体へ替え、hash を取り直す

## 2. 入力

- 対象は 65 件の参照。hash の取り直しを伴う
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 成果物カタログ（`docs/ja/projects/prj-0001/010-deliverables-catalog/dct-*.yaml`）の `evidence_refs` のうち、re-export だけのファイル（例: `cli:src/exec/exec.ts`）を指す参照を、その `symbol` を実際に定義しているファイルへ替える。対象の数え方（どのファイルを re-export だけとみなしたか）と、替えた件数を対応結果に書く。4FZY の監査では 65 件。
- `symbol` が無い参照（ファイル全体）は、re-export の先の複数のファイルのどれを根拠にするかを文書の中身から決め、決められないものは替えずに対応結果に一覧で残す。
- 替えた後に `npx specdojo catalog validate` が通り、`npx specdojo trace stale` を流して、替えた参照を持つ文書の一覧（`changed`・`added`・`removed`）を対応結果に書く。baseline の取り直し（`trace confirm`）は executor が行わない。人の確認として、利用者かオーケストレーターが朝に行う。
- 親の検証（文書の検査・schema の検査を含む）が通る。

## 4. 作業内容

| No  | 作業                                                       | 担当                  | 状態 | メモ                                                                                            |
| --- | ---------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | re-export を指す参照を処理の本体へ替える                   | executor              | done | 対応結果                                                                                        |
| 2   | `catalog validate`・`trace stale` を流して結果を書く       | executor              | done | baseline が 0 件のため `changed` の一覧は出ない                                                 |
| 3   | baseline の取り直し（`trace confirm`）を人の確認として行う | specdojo-orchestrator | done | 対象なし。66 件の文書のどれにも baseline が無く、取り直す記録が無い（2026-12-11、利用者の判断） |

## 5. 対応結果

- 対象の数え方: 参照先のファイルが `export ... from` だけで構成されるものを re-export だけとみなした（`catalog validate` の警告と一致）。`cli:src/exec/exec.ts` 56 件を替えたところ、`catalog validate` が `run/run.ts`（5 件）と `worktree-ops.ts`（1 件）も re-export だけと警告したため、これも替えた。替えた合計は 62 件で、4FZY の監査の 65 件とは一致しない。差の 3 件は未特定。
- 参照はすべて `symbol` の無いファイル全体の参照だった。purpose の記述から次のとおり選んだ。
  - `cli:src/exec/types.ts`: mode・task・milestone の型。
  - `cli:src/exec/role-types.ts`: ロールコード。
  - `cli:src/exec/agent-config.ts`: provider・member・`command_template` の解決。
  - `cli:src/exec/strategy.ts`: Schedule 戦略。
  - `cli:src/exec/events.ts`: 実行イベント。
  - `cli:src/exec/evidence.ts`: evidence。
  - `cli:src/exec/limit.ts`: rate limit。
  - `cli:src/exec/plans-generation.ts`: plan・result の scaffold。
  - `cli:src/exec/worktree.ts`・`cli:src/exec/worktree-ops-lifecycle.ts`: worktree。
  - `cli:src/exec/repo-integration-git.ts`: Git 操作。
  - `cli:src/exec/validate-records.ts`: 実行入力検証。
  - `cli:src/exec/queue.ts`: cycle・auto。
  - `cli:src/exec/run/agent.ts`: agent 起動。
  - `cli:src/exec/run/register-mode.ts`: 登録項目の実行。
  - `cli:src/exec/run/schedule-mode.ts`: Schedule task の実行。
  - `cli:src/exec/run/job.ts`: routine から委譲された実行。
  - `cli:src/exec/run/in-place.ts`: 実行の流れ全体。
  - `cli:src/exec/run/shared.ts`: 並列処理・延期再開。
  - `cli:src/exec/schedule/ready.ts`・`cli:src/exec/schedule/cpm.ts`・`cli:src/exec/schedule/progress.ts`・`cli:src/exec/schedule/schedule.ts`: Schedule の算出。
- 複数の責務にまたがる purpose は先頭の責務で 1 ファイルを選んだ。例は `dct-data-model-bdd.yaml` の plan と result を併記した参照で、`plans-generation.ts` を選んだ。result 側の `results.ts` は含まない。決められずに残した参照は無い。
- `npx specdojo catalog validate`: re-export の警告は 0 件。残る警告は既存の `based_on` の警告のみで、今回の変更とは無関係。
- `npx specdojo trace stale`: `checked=0 stale=0 no-baseline=66 not-created=54 unavailable=1`。baseline が無いため `changed`・`added`・`removed` の一覧は出ない。`unavailable` の 1 件は `cli:.github/instructions/typescript.instructions.md` で、既存の問題。
- `trace confirm` は executor が行わない。人の確認として残す。

- オーケストレーターの確かめ（2026-12-11 未明）: 個票の対応結果と commit（`5f05d653`・`48e5d56c`）を見た。`trace stale` は `no-baseline=66` で、baseline が 1 件も無い。分割の後の grade の結果の置き場の移しで baseline が引き継がれていないか、もともと無かったかを確かめる必要がある。作業 3 の `trace confirm` は取り直す対象が無いため、扱いを利用者に確かめる。

## 6. 関連ドキュメント

- PJR-4FZY の対応結果（元の指摘）。
- `prj-0001:dct-test-specs`
- `prj-0001:dct-data-model-bdd`
- `prj-0001:dct-system-design`
