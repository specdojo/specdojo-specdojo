---
specdojo:
  id: prj-0001:pjr-xszy-human-run-dir-path-budget
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T01:23:27Z"
---

# PJR-XSZY 人の確定の run のフォルダーがタスクの ID を繰り返し、長い ID で path の上限を超える

## 1. 課題内容

execution: human のタスクを claim すると result が runs/schedule/`<task>`/`<task>`/result.md に作られ、T-KATA-WAVE-3-trc-requirements-to-tests-sample-140 で 161 文字になって push の前の検査（path-too-long、上限 160）で止まった。exec shorten-run-dirs もこの形を短くしない

## 2. 入力

- 2026-12-13 の観測: v0.17.0 の準備で project develop の guarded-push が path-too-long で止まった。オーケストレーターが result を runs/schedule/`<task>`/20261212T162108Z-human/ へ移して通した（1344cff0）。CLI は item のフォルダーの下の result を `task_id` で探すため読み取りは変わらない
- exec shorten-run-dirs --dry-run は 0 件移動（人の固定名の run を対象にしない）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | claim で作る固定の名前の run は、run の名前を省くとタスクの ID になる（`cli:src/exec/results.ts` の `taskRecordPaths(executionPath, taskId, opts.runId ?? stem, …)`、`cli:src/shared/run-records.ts` の `runId = taskId`）。そのため `runs/<origin>/<item>/<item>/` になり、長い ID で 160 文字を超える |
| 対応策   | 固定の名前の run のフォルダーを、タスクの ID を繰り返さない短い固定の名前にする。文書の ID と result の探し方は変えない                                                                                                                                                                                 |
| 依存事項 | なし。0.17.1 に含める（indie の判断、2026-12-13）                                                                                                                                                                                                                                                       |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                                                                                                                                          |

完了条件:

- claim（`exec claim`、`execution: human` のタスクと、run の名前を指定しない claim の流れ）で作る固定の名前の run のフォルダーを、タスクの ID を繰り返さない短い固定の名前にする。名前は executor が決め、理由を個票の対応結果に書く。同じタスクを claim し直したときに同じ result を使い回す今の動き（`cli:src/exec/results.ts` の fixed-name の扱い）は保つ。
- 短いフォルダーでも、result・plan の文書の ID（`<project>:xer-<task>` など、今の形）が変わらず、タスクの間で重ならない（`recordStem`・`runRecordPaths` を合わせる）。result の探し方（item のフォルダーの下で `task_id` を見る `findRunRecord`）で、新しい形と古い `<item>/<item>/` の形の両方が読める。
- `exec shorten-run-dirs` が、既存の `<item>/<item>/` の形の固定の名前の run を新しい短い形へ移し、参照を直す。`--dry-run` で移す件数が出る。
- claim の時点で、作る記録のパスが上限（`RUN_RECORD_PATH_BUDGET`、160 文字）を超えるなら、記録を作らずに理由を示して止める。
- テスト: 長いタスクの ID（`T-KATA-WAVE-3-trc-requirements-to-tests-sample-140` の長さ以上）で claim した記録が上限に収まること、claim し直しで result が使い回されること、文書の ID が変わらず重ならないこと、`shorten-run-dirs` が古い形を移すこと、上限を超える claim が止まること。
- 文書: `cli:docs/ja/specdojo/references/command-reference.md` の `exec claim`・`exec shorten-run-dirs` と、記録の置き場と名前を説明している文書（ドキュメント構成ガイドの「記録の置き場と名前の一覧」など、`git grep` で探す）を新しい形に合わせる。
- prj-0001 の既存の記録（`docs/ja/projects/prj-0001/execution/runs/`）は executor が移さない。移すのはオーケストレーターが `exec shorten-run-dirs` で行う。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
