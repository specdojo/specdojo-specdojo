---
specdojo:
  id: prj-0001:pjr-xszy-human-run-dir-path-budget
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T01:23:27Z"
  completed_at: "2026-12-13T03:48:49Z"
  conclusion: 固定の名前の run を `<項目>`/fixed/ にし、claim が上限を超える記録を作らずに止まるようにした。prj-0001 の既存の記録も移した
---

# PJR-XSZY 人の確定の run のフォルダーがタスクの ID を繰り返し、長い ID で path の上限を超える

## 1. 課題内容

execution: human のタスクを claim すると result が runs/schedule/`<task>`/`<task>`/result.md に作られ、T-KATA-WAVE-3-trc-requirements-to-tests-sample-140 で 161 文字になって push の前の検査（path-too-long、上限 160）で止まった。exec shorten-run-dirs もこの形を短くしない

## 2. 入力

- 2026-12-13 の観測: v0.17.0 の準備で project develop の guarded-push が path-too-long で止まった。オーケストレーターが result を runs/schedule/`<task>`/20261212T162108Z-human/ へ移して通した（1344cff0）。CLI は item のフォルダーの下の result を `task_id` で探すため読み取りは変わらない
- exec shorten-run-dirs --dry-run は 0 件移動（人の固定名の run を対象にしない）

## 3. 影響範囲

| 観点         | 影響                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| スコープ     | CLI の run の置き場（`cli:src/shared/run-records.ts`）・claim・`exec shorten-run-dirs`・記録の移行の notice と、その文書 |
| スケジュール | 0.17.1 に含める                                                                                                          |
| コスト       | CLI の変更とテストの追加だけ                                                                                             |
| 品質         | 長いタスク ID の人の確定で push の前の検査（path-too-long）が止まらなくなる                                              |
| 関係者       | DEV（実装）、オーケストレーター（既存の記録を `exec shorten-run-dirs` で移す）                                           |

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

### 5.1. 解決内容

- 固定の名前の run（run ID が項目 ID と同じ run）のディレクトリを `fixed` にした（`runs/<出どころ>/<項目 ID>/fixed/`）。`fixed` にした理由: 長さが一定（5 文字）でタスク ID の長さに依らないこと、時刻や乱数を含まずタスク ID だけから決まるため claim し直しで同じ result を使い直せること、`<UTC>-<rand>` の run の名前と重ならないこと、`fixed-name` という既存の扱いの名前と合うこと。`T-KATA-WAVE-3-trc-requirements-to-tests-sample-140` の result は 161 文字から 116 文字になる。
- `cli:src/shared/run-records.ts`: `runDirectoryName` が項目 ID と同じ run ID（大文字小文字を問わない。昔の Job の `JBR-…` は除く）に `FIXED_RUN_DIRECTORY` を返す。`runRecordPaths` は `fixed` が無く昔の `<項目 ID>/<項目 ID>/` があればそれを使い、どちらも無ければ PJR-0E58 で移した `<UTC>-<識別子>` を探す。`recordStem` は `fixed` の run に項目 ID を返すため、文書 ID（`<project>:xer-<task>`）と stem は今の形のままで、タスクの間で重ならない。`findRunRecord`・`resolveRunRecordRef` は新旧どちらの形も読める。
- `cli:src/exec/results.ts`: `scaffoldResult` の置き場の決め方を `scaffoldResultPath` に分けた（動きは同じ）。既存の result があれば使い直す今の扱いは変えていない。
- `cli:src/exec/core.ts`・`cli:src/exec/commands.ts`: `assertClaimRecordPathBudget` を足し、`exec claim`（`--task` 指定と、タスクを選ぶ claim の両方）がイベントを書く前に、作る result のリポジトリのルートからのパスを `RUN_RECORD_PATH_BUDGET`（160）と比べる。超えるときはイベントも記録も書かずに、パスの長さと上限を示して（`claim record path is <n> characters; maximum is 160 …`）終了コード 1 で止める。既にある result の使い直しとリポジトリの外の記録は止めない。
- `cli:src/exec/shorten-run-dirs.ts`: `runDirectoryName` の変更で、`<項目 ID>/<項目 ID>/` を `<項目 ID>/fixed/` へ移し、参照（`runs/<出どころ>/<項目 ID>/<run>`）を書き換えるようになった。`--dry-run` の件数にも入る。
- `cli:templates/notices/records-migration-0-15.yaml`: 「項目 ID をそのまま名前にした run」の条件 `runs/schedule/*/[!0-9]*/*` が `fixed` にも当たり、移した後も notice が出続けるため `[!0-9f]*` にした。
- `cli:src/migrations/migrate-records.ts`: 入口では `run-dirs` 段が先に `fixed` へ移すため、`item-named-runs` 段に移すものが残らないことを注記した。
- テスト: `cli:tests/src/exec/fixed-name-run.test.ts` を足した（長いタスク ID の claim の記録が上限に収まる・claim し直しで同じ result・文書 ID と stem が変わらず重ならない・新旧の形を読める・上限を超える claim が記録を作らずに止まる）。`cli:tests/src/exec/shorten-run-dirs.test.ts` に古い形を `fixed` へ移す・`--dry-run` の件数・移した先がある場合に飛ばすテストを足し、`cli:tests/src/exec/run-records.test.ts`・`cli:tests/src/migrations/migrate-records.integration.test.ts` の期待を新しい形に合わせた。
- 文書: [[specdojo:command-reference|コマンドリファレンス]] の `exec claim`・`exec shorten-run-dirs`、[[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] の「run ID」「run のディレクトリ名と Job の run」「項目 ID をそのまま名前にした run」を新しい形に合わせた。ドキュメント構成ガイドは run の名前を書かず、このガイドを参照するだけのため変えていない。
- prj-0001 の既存の記録（`docs/ja/projects/prj-0001/execution/runs/`）は移していない。

### 5.2. 確認結果

- executor が対象を絞って流した `npx vitest run`（unit: `fixed-name-run`・`run-records`・`shorten-run-dirs`・`results`・`unblock-claim-owner`・`event-msg-default`・`validate-records`・`notice`・`condense`、integration: `migrate-records`・`trailing-records`・`validate-records-commit`・`notice`）はすべて通った。変えた TS の `eslint` はエラーなし（`registerExecCommands` の長さの警告は前からある）。変えた文書の markdownlint は 0 件。
- `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査は親の検証で確かめる。

### 5.3. 申し送り

- オーケストレーターが移した `runs/schedule/T-KATA-WAVE-3-trc-requirements-to-tests-sample-140/20261212T162108Z-human/` は `<UTC>-<rand>` の形でも PJR-0E58 の識別子でもないため、`exec shorten-run-dirs` は移さず、claim し直すと新しい `fixed/` に別の result を作る。読み取り（`findRunRecord` の `task_id`）は変わらない。揃えるなら手で `fixed/` へ移す。
- `item-named-runs` 段（PJR-0E58）は、入口では `run-dirs` 段の後に流れるため移すものが残らない。段だけを流すと `<UTC>-<識別子>` へ移す。段を退役させるかは別に判断する。

### 5.4. CHANGELOG に書く事項

区分は「不具合修正」。

```markdown
- `execution: human` のタスクなどを claim したときの result が `runs/<出どころ>/<タスク ID>/<タスク ID>/` とタスク ID を繰り返し、長いタスク ID で push の前の検査（path-too-long、160 文字）に止まっていた不具合を直しました。固定の名前の run は `runs/<出どころ>/<タスク ID>/fixed/` に作り、文書 ID と claim し直しで同じ result を使い直す扱いは変えません。作る result が 160 文字を超えるときは、claim がイベントも記録も書かずに止まります。昔の `<タスク ID>/<タスク ID>/` はそのまま読め、`exec shorten-run-dirs`（記録の移行の入口の `run-dirs` 段）で `fixed/` へ移せます（PJR-XSZY）。
```

### 5.5. オーケストレーターの確かめ

- 親の検証（`typecheck`・`lint-ts`・`test-unit`・`test-integration` と文書の検査）が通ったことを確かめ、cli の `feature/prj-0001/human-run-dir` を develop へ `--no-ff` で取り込んだ（cli 25da988）。`CHANGELOG.md` は変わっていない。
- cli develop の build で、prj-0001 に `exec shorten-run-dirs --dry-run`（12 件を移す）を流してから本実行し、`<項目>/<項目>/` の 12 件を `fixed/` へ移した。申し送りの `20261212T162108Z-human` も手で `fixed/` へ移した（9c2daa44）。移した後の `exec validate` は通った。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: run の置き場と名前、既存記録の移行の正本。
- [[specdojo:command-reference|コマンドリファレンス]]: `exec claim`・`exec shorten-run-dirs`。
