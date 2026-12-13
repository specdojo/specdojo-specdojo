---
specdojo:
  id: prj-0001:pjr-qp49-coordinator-plan
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T12:04:30Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T13:01:48Z"
  conclusion: coordinator plan draft・plan approve、要約値と期限の検証関数を作り、設計の文書の上限の記述を M9H2 の追記に合わせた（cli feature/coordinator）。register add --commit が予約名をロックの段で拒否する不具合も直した
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
---

# PJR-QP49 実行計画の decision と承認の記録（coordinator plan）を作る

## 1. 概要

coordinator plan draft・plan approve を作り、prj-0000 の decision の決定内容の表・要約値・期限で実行計画と利用者の承認を記録する

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 3 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator plan draft --project <統括の project> --date <YYYY-MM-DD> --input <file>` が、統括が選んだ項目と理由の YAML を `coordinator collect` の結果と照らし、統括の project に「`<YYYY-MM-DD>` の実行計画」の decision を起票する。決定内容の表（列: 順・`ref`・`repository`・理由・難しさ）、入力の章（collect の実行時刻と各 project の読んだ commit）、`derived_from`（統括の epic）を設計の文書のとおりに書く。collect に無い項目・open でない項目・依存が止めている項目・1 日 10 件を超える案は、理由とともに拒否する。`--dry-run` がある。
- `coordinator plan approve --project <統括の project> --id <計画の ID> --by <人> --reason <text>` が、決定内容の表を正規化した sha256 を `plan-digest=sha256:<hex>` として `--reason` の先頭に入れて `register close`（`decided`）する。`--by` が名簿の人でなければ拒否する。`coordinator-orchestrator` の主体では拒否する。
- 計画の有効期間（題の日付の終わりまで）と、要約値を計算し直して一致を確かめる関数を、4 番の子（grant）が使える形で用意している。
- 上限の「project ごとに同時 2 件」は、付与して終わっていない項目の数では数えず、夜間実行の並列数に任せる（PJR-M9H2 の決定内容の追記、2026-12-13）。計画の上限の検査は 1 日 10 件だけとし、設計の文書の該当の記述（上限の表と `_UNDECIDED_`）をこの決定に合わせて直す。
- 単体テストで、起票の書式・拒否の各場合・要約値の一致と不一致・人でない承認の拒否を確かめている。
- コマンドリファレンスに `coordinator plan` の章がある。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                          | 担当 | 状態 | メモ                                                                         |
| --- | ----------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | 計画の純関数（表・要約値・期限・照合）を `cli:src/coordinator/plan.ts` に作る | DEV  | done | 付与（4 番の子）が使える形で export                                          |
| 2   | `coordinator plan draft`・`plan approve` を実装する                           | DEV  | done | `cli:src/coordinator/plan-runner.ts`・`cli:src/commands/coordinator-plan.ts` |
| 3   | `register add --commit` が予約名の許す操作を取り違える不具合を直す            | DEV  | done | ロックの持ち主の解決だけ検査を外した（`registerLockActor`）                  |
| 4   | 設計の文書の上限の記述を決定（PJR-M9H2 の追記）に合わせて直す                 | DEV  | done | 上限の表・`_UNDECIDED_`・設定例・結合テストの観点                            |
| 5   | 単体テストと結合テストを書く                                                  | DEV  | done | `plan.test.ts`（13 件）、`plan.integration.test.ts`（5 件）                  |
| 6   | コマンドリファレンスに `coordinator plan` の章を足す                          | DEV  | done | 「21.2. coordinator plan」                                                   |
| 7   | 親の検証（`npm test` を含む）                                                 | -    | open | executor は全体の `npm test` を走らせない。親の検証で確かめる                |

## 5. 対応結果

実施内容:

- `coordinator plan draft --project --date --input [--epic] [--dry-run] [--commit]` を追加した。統括が選んだ項目と理由の YAML（`items: [{ref, reason}]`）を `coordinator collect` の結果と照らし、統括の project に題「`<YYYY-MM-DD>` の実行計画」の decision を `coordinator-orchestrator` の名で起票する。決定内容の表（順・`ref`・`repository`・理由・難しさ）、入力の章（collect の実行時刻と各 project の読んだ ref と commit）、`derived_from`（統括の epic。`--epic` が無ければ open の epic が 1 つのときだけ）、`due_on`（計画の日付）を書く。
- 拒否する案は理由をまとめて出し、何も書かない: collect に無い項目、`open` でない項目、依存が止めている項目、todo・issue でない項目（autopilot の対象外）、重複、0 件、11 件以上、実在しない日付、同じ日付の計画がすでにある場合。
- `coordinator plan approve --project --id --by --reason [--dry-run] [--commit]` を追加した。決定内容の表を正規化して sha256 を計算し、`plan-digest=sha256:<hex>` を `--reason` の先頭に入れて `register close`（`decided`）する。`--by` が名簿の人でない場合（`coordinator-orchestrator` などの予約名、名簿にない名前、agent）、期限切れの計画、`open` でない計画は拒否する。
- 付与（4 番の子）向けに `planValidUntil`・`isPlanValid`・`computePlanDigest`・`parsePlanDigestFromReason`・`verifyPlanDigest`・`parsePlanTable`・`extractPlanSection` を `cli:src/coordinator/plan.ts` から export した。期限は題の日付の翌日 0 時（`run.register_date_timezone`）。
- 設計の文書の上限を PJR-M9H2 の追記（2026-12-13）に合わせた。上限の表の「project ごとに同時 2 件」の行と `_UNDECIDED_` を外し、project ごとの同時件数は夜間実行の `--parallel` に任せると書いた。決定の表、設定例の `coordinator.limits`（`concurrent_per_project` を削除）、結合テストの観点の「同時 3 件目」も合わせた。計画の上限の検査は 1 日 10 件だけにした。
- 不具合を 1 件直した: `register add --commit` はロックの持ち主を、操作の記述なしで actor を解決して決めていたため、許す操作を絞る予約名 `coordinator-orchestrator` が記帳の前に拒否されていた。ロックの持ち主の解決だけ検査を外す `registerLockActor` を足し、各 mutation の検査はそのままにした。
- コマンドリファレンスに「21.2. coordinator plan」の章を足した。

検証（executor）: `tsc -b --noEmit`、`eslint`、`prettier`、`lint:md:changed`、`lint:fm:changed`、`test:docs`（567 件）、単体テスト（71 ファイル、1237 件）、結合テスト `tests/src/coordinator`（8 件）が通った。全体の `npm test` は親の検証で確かめる。

変更ファイル（cli）:

- `src/coordinator/plan.ts`（新規）・`src/coordinator/plan-runner.ts`（新規）・`src/commands/coordinator-plan.ts`（新規）・`src/commands/coordinator.ts`
- `src/register/core.ts`・`src/register/register.ts`（`registerLockActor`）
- `tests/src/coordinator/plan.test.ts`・`tests/src/coordinator/plan.integration.test.ts`（新規）
- `docs/ja/specdojo/references/command-reference.md`・`docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`

`CHANGELOG.md` は変えていない。区分と行の文案:

- 区分: Added（追加）
- 行の文案: `` `coordinator plan draft` と `coordinator plan approve` を追加した。統括が選んだ項目を `coordinator collect` の結果と照らして「`<YYYY-MM-DD>` の実行計画」の decision に起票し、決定内容の表の sha256（`plan-digest=sha256:<hex>`）を添えて利用者の承認を記録する。`register add --commit` が `coordinator-orchestrator` をロックの段で拒否していた不具合も直した。 ``

残課題:

- 計画の項目を 1 日 10 件に絞る検査は固定値で、`coordinator.limits.daily_autopilot` の設定は 4 番の子（grant）で読む。
- `--input` の YAML に `repository` を書いたときは collect の値と一致を検査する（省略可）。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]
- [[specdojo:command-reference|コマンドリファレンス]]
