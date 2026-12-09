---
specdojo:
  id: prj-0001:pjr-j6yd-run-records-no-absolute-paths
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T22:49:57Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-09T11:27:10Z"
  conclusion: 実行記録を書く前に絶対パスを印へ置き換え、読み戻す値は読むときに解決するようにした。JSEY の smoke の記録に絶対パスが無いことを確かめ、specdojo-cli の develop へ取り込んだ
---

# PJR-J6YD 実行記録に絶対パスを残さない

## 1. 概要

runner が `execution/` の下へ書く実行記録（`evidence.json`・各ログ・`job-run.json`・`exec/trials` など）に、worktree や cwd の絶対パスが残り、PC やフォルダ名が git に入る。主な経路は、親の検証のツールの出力、runner が JSON の値として書くパス、agent の出力である。今後の記録では、書く前にパスを印へ置き換え、読み戻す値は読むときに解決する。既存の記録は直さない。

## 2. 入力

- 2026-12-09 時点で prj-0001 の commit 済みの実行記録の約 3,800 ファイルに /workspaces/... の絶対パスがある。主に evidence.json（約 2,800）、executor.log、parent-validation の log、job-run.json、exec/events、exec/trials、watch/diagnoses。項目は `limit_worktree`・worktree・cwd など
- 利用者の方針: devcontainer では絶対パスでも問題ないため既存の記録は直さない。今後の記録で発生しないようにすればよい
- PJR-D209（worktree の npm link と C9ST のパスの直し）とは別の項目として扱う

## 3. 完了条件

- runner が `execution/` の下へ書く実行記録（`evidence*.json`・`executor*.log`・`reporter*.log`・`parent-validation-*.log`・`step-*.log`・`job-run.json`・`exec/events`・`exec/trials`・`watch/diagnoses` など）に、その PC の絶対パスを書かない。書く前に次の置き換えを通す。
  - task worktree のルートは `<worktree>`、本体の作業ツリーのルートは `<repo>`、`repos` の各リポジトリとその worktree は `<repo:<name>>`、実行中の SpecDojo のパッケージのルートは `<specdojo>`、利用者のホームは `~` とする。印の綴りは executor が決め、理由を個票の対応結果に書く。
  - 置き換えは、ツールの出力（親の検証の lint・vitest・schema 検査の出力など）と agent の出力の文中のパス、JSON の値（`worktree`・`cwd`・`command` など）の両方に効く。
- runner が記録から読み戻す値（`limit_worktree` など、再開や片付けで場所を引く値）は、印のまま保存し、読むときに今の PC のパスへ解決する。既存の記録の絶対パスも今までどおり読める。
- 既存の記録は書き換えない。devcontainer の中かどうかで振る舞いを分けない。
- 人や agent が書く plan・result・個票の本文は置き換えの対象にしない。runner が生成する plan の文面に絶対パスを入れない。
- 単体テストで、置き換え（worktree・本体・`repos`・パッケージ・ホーム、Windows の区切りと大文字小文字）、読み戻し（印と既存の絶対パスの両方）、置き換え後も記録の JSON が壊れないことを確かめる。
- 実行記録の置き場と形を説明するガイドに、記録のパスの印を書く。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、specdojo-specdojo から `--worktree` の run を 1 件流して、その run が commit した実行記録に `/workspaces/` などの絶対パスが無いことを `git grep` で確かめる。

## 4. 作業内容

| No  | 作業                                                                       | 担当                  | 状態 | メモ                                                                                                                                           |
| --- | -------------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 実行記録を書く箇所を洗い出し、書く前の置き換えを 1 か所に集める            | executor              | done | `cli:src/shared/record-paths.ts` を新設し、evidence・ログ・events・`job-run.json`・trials・watch・pipeline-state・検査の要約の書き込みから呼ぶ |
| 2   | 読み戻す値（`limit_worktree` など）を印で保存し、読むときに解決する        | executor              | done | `limit_worktree`・`job-run.json`・trial の worktree を読むときに解決する。印の前の絶対パスもそのまま読む                                       |
| 3   | 単体テストとガイドを直す                                                   | executor              | done | `cli:tests/src/shared/record-paths.test.ts` を足し、ガイドに「記録のパスの印」を足した                                                         |
| 4   | 統合の後に worktree の run を 1 件流し、記録に絶対パスが無いことを確かめる | specdojo-orchestrator | done | JSEY の smoke で確かめた                                                                                                                       |

## 5. 対応結果

### 5.1. 印の綴り

| 印              | root                                                            |
| --------------- | --------------------------------------------------------------- |
| `<worktree>`    | task worktree のルート（`exec trial` では各 trial の worktree） |
| `<repo>`        | 本体の作業ツリーのルート（in-place の run の作業場所もこれ）    |
| `<repo:<name>>` | `repos` の各リポジトリ（本体の checkout と task worktree）      |
| `<specdojo>`    | 実行中の SpecDojo のパッケージのルート                          |
| `~`             | 利用者のホーム                                                  |

- 理由: 完了条件の例の綴りをそのまま使った。山括弧の印はパスの文字に現れないため、絶対パスや相対パスと取り違えない。`~` はシェルの慣用でホームと読める。`<repo:<name>>` は `repos[].name` を持つため、読み戻しで設定から場所を引ける。
- 印は result へ描くときに既存の処理（`reporterInlineText`）で `&lt;`・`&gt;` にエスケープされ、Markdown を壊さない。

### 5.2. 置き換えの仕組み

- `cli:src/shared/record-paths.ts` に置き換え（`maskRecordPaths`・`maskRecordValue`・`recordJson`・`redactRecordText`）と解決（`resolveRecordPath`・`resolveRecordText`・`resolveRecordValue`）を集めた。
- root は実行中に登録する。`ensureExecWorktree`・`findExecWorktree`（project の worktree）、`resolveProductRepos`・`toProductWorktree`（`repos`）、`recordExecutorEvidence`・`recordCommandEvidence`・`runParentValidationBatch` が登録する。本体の既定は runner の cwd から引き、ホームとパッケージは既定で持つ。in-place の run で worktree が本体と同じときは `<repo>` のまま。
- 長い root から先に置き換える。前後がパスの文字に続くとき（`...-review` など）は別のパスとして残す。Windows の root は区切り（`\`・`/`、JSON の `\\`）と大文字小文字を問わない。
- 鍵の伏せ字（`redactSensitiveText`）の後、切り詰めの前に通す。切り詰めで `/workspaces/spe…` のような断片は残らない。

### 5.3. 置き換える記録

- `evidence*.json`・`executor.log`・`reporter-attempt-*.log`・`parent-validation-attempt-*.log`・`command.*.log`・`step-*.log`（`cli:src/exec/evidence.ts`）、検査の要約（`cli:src/exec/parent-validation.ts`）。agent の報告の各欄も `boundedText` で通る。
- `exec/events`（`cli:src/exec/events.ts`）、`pipeline-state.json`、`job-run.json`（`cli:src/job/job.ts`）、`exec/trials` の比較と evidence、`watch/` の event と診断、git の失敗ログ（`appendGitFailureLog`）、検証の計測の行。
- runner が生成する Job の plan のコマンド・入力・対象パスは印で書く（コードの中なので Markdown を壊さない）。人や agent が書く plan・result・個票の本文は変えない。

### 5.4. 読み戻し

- `limit_worktree`: `selectDueDeferredLimitTasks` が読むときに解決する。`exec resume --due` はタスクの worktree（`plannedProjectWorktreePath`）を `<worktree>` に当てる。
- `job-run.json`: `loadJobRunRecord` がコマンド・入力・冪等キーの印を解決して読む。保存した冪等キーと今の PC の冪等キーの比較が揃う。
- `exec/trials`: 各 trial の worktree はその trial の `<worktree>` で保存し、`resolveTrialWorktrees` が登録済みの worktree か `<worktree_base>/<branch 名>` へ解決する。
- 既存の絶対パスはどれもそのまま読める。既存の記録は書き換えない。devcontainer の中かどうかで振る舞いを分けない。

### 5.5. 検証

- 型検査（`npx tsc -p tsconfig.json --noEmit`・`npx tsc -p tsconfig.test.json --noEmit`）、変更した TypeScript の eslint（警告は既存の行数のみ）、ガイドの markdownlint は通った。
- 単体テスト `cli:tests/src/shared/record-paths.test.ts`（17 件）は通った。worktree・本体・`repos`・パッケージ・ホーム、Windows の区切りと大文字小文字、読み戻し（印と既存の絶対パス）、置き換え後の JSON の妥当性、`limit_worktree` を確かめる。
- exec・job・shared・routine・register の単体テストは、agent の環境の `SPECDOJO_REPO_*` を外して流し、190 ファイル・3,508 件が通った（3 件は既存の skip）。外さずに流すと `cli:tests/src/exec/run/pinned-rate-limit.test.ts` の 2 件が落ちる。`withAgentExtraRoots` が product root を拾うためで、変更とは関係しない（PJR-4FZY の SPL-07）。
  - sandbox では `env -u` を使えないため、`SPECDOJO_REPO_*` を消して cwd を cli へ移す包みの設定（作業用の `tmp/` に置き、commit しない）から `vitest.unit.config.ts` を読み込んで流した。

### 5.6. 残課題

- Job のコマンドの先頭の node の実行ファイル（`/usr/local/bin/node` など）はどの root にも入らないため残る。利用者のフォルダ名は含まないが、消すなら別の印（例: `<node>`）を足す。
- `watch` の対処（remedy）のログのように、子プロセスの出力を直接ファイルへつなぐ記録は置き換えられない。
- 同じプロセスで複数の task を流すと、登録したどの task worktree も `<worktree>` になる（記録からは区別しない）。
- 統合の後の実 run での確かめ（作業内容の 4）はオーケストレーターが行う。

### 5.7. CHANGELOG に書く事項

- 区分: Changed
  - 行の文案: runner が `execution/` の下へ書く実行記録（evidence・各ログ・`job-run.json`・`exec/events`・`exec/trials`・`watch` の記録など）に、その PC の絶対パスを書かないようにした。task worktree は `<worktree>`、本体は `<repo>`、`repos` は `<repo:<name>>`、パッケージは `<specdojo>`、ホームは `~` に置き換え、読み戻す値は読むときに今の PC のパスへ解決する。既存の記録はそのまま読める（PJR-J6YD）。

### 5.8. 統合の後の確かめ（オーケストレーター、2026-12-09）

- run は 3 回止まった。1 回目は executor の手元の単体テスト 2 件が `SPECDOJO_REPO_*` で落ちた（PJR-4FZY の SPL-07）。2 回目はオーケストレーターの再開の指示の文が plan に写されて MD037 に当たった。plan の該当行を直し、3 回目の `--resume` で統合まで通った。
- 統合先は `specdojo-cli` の `feature/run-records-no-absolute-paths`（`b40b456`・`242836b`）。feature を別の worktree で build し、`node_modules/specdojo` を一時的にそこへ link して `exec smoke --register PJR-JSEY --targets PJR-J6YD` を流した。JSEY は start → review まで通り、その run が commit した記録 6 件（`evidence.json`・`executor.log`・`parent-validation-metrics.jsonl`・`pipeline-state.json`・`plan.md`・`result.md`）に `/workspaces/` と `/home/` の絶対パスは無く、`<repo:cli>` の印が 3 か所に入った。
- 同じ時刻に commit された PJR-J6YD 自身の記録には絶対パスが残る。直す前の CLI で書かれたもので、既存の記録は直さない方針どおり。
- `package.json` は差分に無い。確かめた後に feature を `develop` へ `--no-ff` で取り込み（`759f365`）、本体の dist を作り直し、link を戻した。push はしていない。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: 「記録のパスの印」に印の一覧と扱いを書いた。
