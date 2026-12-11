---
specdojo:
  id: prj-0001:pjr-xzzm-routine-sync-branch-lease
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
  registered_at: "2026-12-11T14:37:51Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T15:26:58Z"
  conclusion: 同期の種類 routine（reports/・watch/）と、sync/routine への fast-forward の push での実行の取り合い・期限（既定 6h）・--force を足した。runs/job/ は範囲の外で、扱いは別の項目で決める
  commit_type: feat
  commit_scope: routine
---

# PJR-XZZM routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ

## 1. 概要

cron の routine の記録（報告・job の実行記録・watch の記録）が作業ツリーに残り続けるため、3 つ目の同期の種類 routine を足して専用ブランチへ記帳する。同じブランチへの fast-forward の push で実行枠を取り合い、複数のマシンで同じ回を二重に実行しない

## 2. 入力

- 利用者の判断（2026-12-11）: 次のリリース（0.16.0）の前に入れる。routine を複数のマシンで起動しないよう、sync/routine で制御する
- 今の同期の種類は register と exec-events（cli:src/shared/specdojo-config.ts の `SYNC_BRANCH_KINDS`）。develop への取り込みは register branch-merge
- 2026-12-08〜12-10 の routine の記録 97 ファイルが commit されずに残っていた（オーケストレーターが 8ef46433 でまとめて commit した）
- watch の生の記録（events・diagnoses）も、今は routine の記録として同じブランチに置く。残すかどうかの見直しは別の項目にする

## 3. 完了条件

- 同期の種類に `routine` を足す（`cli:src/shared/specdojo-config.ts` の `SYNC_BRANCH_KINDS`、設定の `sync.branches.routine.branch`、既定は `project/<project-id>/sync/routine`）。範囲は routine と job が書く記録（`execution_path` の `reports/`・`runs/job/`・`watch/` など。範囲は executor が実装を読んで決め、対応結果に一覧で書く）。register・exec-events と範囲を重ねない。`register branch-merge`・`branch-push`・`branch-refresh`・`branch-guard`・`branch-check` と GitHub Actions の雛形が、既存の 2 種類と同じく `routine` を扱う。
- `sync` が有効な project で `routine run`（`--due` を含む）を流すと、記録を作業ツリーに残さず、`sync/routine` の専用 worktree へ commit して push する。既存の register の記帳と同じロックと専用 worktree の仕組みを使う。`sync` が無効な project は今までどおり作業ツリーに書く。
- 実行の取り合い: routine の各回を始める前に、`sync/routine` を fetch し、その回（routine の id と予定の時刻の枠）の「実行中」の印（マシンの名前・取った時刻・期限）を commit して fast-forward だけで push する。push が通ったマシンだけが実行し、拒まれたら fetch し直して、既に取られている回は飛ばす。終わったら結果の記録と「完了」の印を同じブランチへ commit して push する。完了の印がある回は、どのマシンも実行しない。
- 期限: 「実行中」の印の期限を過ぎても完了の印が無い回は、ほかのマシンが取り直せる。期限は routine ごとに定められ、既定は executor が決めて理由を書く。
- remote に届かないときは、その回を実行せず、手元に警告を残す。手動の `routine run` も取り合いを通し、`--force` で取り合いを飛ばせる（飛ばしたことを記録に残す）。
- 2 つの複製（clone）で同じ回を同時に流し、片方だけが実行することを、手元の bare リポジトリを remote にした結合テストで確かめる。期限切れの取り直し、完了済みの回の飛ばし、remote に届かないとき、`sync` が無効なときもテストで確かめる。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync` の節と、`cli:docs/ja/specdojo/references/command-reference.md` の `routine` の節に、種類 `routine`・取り合い・期限・`--force` を書く。`cli:CHANGELOG.md` の `[Unreleased]` に `specdojo.config.json` の `sync.branches.routine` を含む行を足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。保護された設定（`.specdojo/` など）は変えない。prj-0001 の設定への反映が要るなら、その案を対応結果に書く。

## 4. 作業内容

| No  | 作業                                                         | 担当                  | 状態 | メモ                                                                                                                                                                                                                |
| --- | ------------------------------------------------------------ | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 同期の種類 routine と routine の記帳を足す                   | executor              | done | `SYNC_BRANCH_KINDS` に `routine` を足し、範囲・記帳・取り込みを実装した                                                                                                                                             |
| 2   | 実行の取り合いと期限・`--force` を足し、結合テストで確かめる | executor              | done | `cli:src/routine/sync.ts` と結合テスト 6 件（3 回流して安定）                                                                                                                                                       |
| 3   | 設定とコマンドのリファレンス・CHANGELOG を書く               | executor              | done | 設定・コマンドのリファレンスと `[Unreleased]` に書いた                                                                                                                                                              |
| 4   | 確かめて cli の develop へ取り込む                           | specdojo-orchestrator | done | 差分と結合テストの 6 つの場合を確かめ、cli の develop へ 1265226 で取り込んだ。取り込んだ develop（cli 1265226）で dist・型・ESLint（エラー 0）・ユニット 5,791 件・結合 845 件が通った（2026-12-12 未明、未 push） |

## 5. 対応結果

### 5.1. 実施内容

- 同期の種類: `cli:src/shared/specdojo-config.ts` の `SYNC_BRANCH_KINDS` を `register`・`exec-events`・`routine` にし、設定の schema に `sync.branches.routine.branch`（既定 `project/<project-id>/sync/routine`）を足した。種類の選び方を否定（「register 以外」など）から種類の一致へ直し、3 本のブランチ名の重複を拒む。`register_sync`（互換）には routine のブランチを作らない。
- routine のブランチの範囲（`cli:src/shared/register-branch.ts` の `routineRecordScope`）: `execution_path` の次の 3 つ。register・exec-events と重ならない。
  - `reports/`: 朝報告（夜のオーケストレーター・夜の結合テスト・trace stale・見張り）。
  - `watch/`: 見張りの events・diagnoses・`watch-control.json`。
  - `routines/`: job run の無い失敗の記録（`routines/failures/`）と取り合いの印（`routines/leases/<routine-id>/<回>.json`）。
- 範囲から外したもの: `runs/job/`。review 付きの Job は run の記録を成果と一緒に review の worktree で commit し、develop へ merge する（`cli:src/exec/run/job.ts`）。範囲に入れると、その commit を `register-branch-guard` が止める。
- 取り合い（`cli:src/routine/sync.ts`）: 回ごとに routine のブランチを fetch し、印が無いか期限切れなら「実行中」の印（マシンの名前・pid・取った時刻・期限）を commit して force なしで push する。push が通ったマシンだけが実行する。拒まれたら（`fetch first`・`non-fast-forward`、同時の push の `incorrect old value provided`・`cannot lock ref`）印の commit を外して取り直し、取られた回は飛ばす。完了の印がある回はどのマシンも実行しない。回は、cron では予定の時刻、interval では区切りの始まり（Unix 時刻の 0 から）、手動の `--id` では直近の予定の時刻を使う。
- 期限: routine の `policy.lease_ttl`（`<整数><m|h|d|w>`）で決め、既定は `6h`。何時間もかかる routine（agent の exec のサイクル・夜の結合テスト）を流している間に別のマシンが取らず、止まったマシンの毎日の回をその日のうちに取り直せる長さにした。
- 記帳: 回が終わると、作業ツリーの範囲の記録と「完了」の印（結果・終わった時刻）を、register と同じロックと専用 worktree の仕組み（`inRegisterBranchSync`・`pushRegisterBranch`）で commit して push する。30 日より前の印は記帳のときに消す。最初の実行が `register branch-push` と同じ処理でブランチを作り、送れなかった記帳も送る。
- remote に届かないとき: その回を実行せず、標準エラー出力に `warning:` を出し、端末側の履歴に `skip_reason: lease`・`retry_pending: true` を残す（終了コード 0）。`--force` は取り合いを飛ばし、完了の印と履歴に `forced: true` を残す。`sync` が無効な project は今までどおり作業ツリーに書く。
- 取り込みと検査: `register branch-merge` は routine のブランチを 3 番目に取り込む。ブランチがまだ無ければ `absent` で飛ばし、取り込む内容と同じ作業ツリーの写しを片づけてから merge する。違う中身の写しが残れば `deferred` で見送る。`branch-guard` は routine のブランチが手元（ローカルかリモート追跡）にできてから routine の範囲を調べる。0.15 の記録の移行が develop で範囲の記録を動かすのを止めないためである。`branch-refresh` はまだ無い routine のブランチを飛ばす。`branch-push`・`branch-check`・GitHub Actions の雛形・lefthook の pre-commit の雛形も `routine` を扱う。
- 文書: `cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync` の節、`cli:docs/ja/specdojo/references/command-reference.md` の `routine` と `register branch-merge` の節、`cli:CHANGELOG.md` の `[Unreleased]` に書いた。

### 5.2. 確かめたこと

- 結合テスト `cli:tests/src/routine/routine-sync.integration.test.ts`（手元の bare リポジトリを remote にする）。6 件とも通り、3 回流して安定していた。
  - 2 つの複製で同じ回を同時に流すと、片方だけが実行し、記録と完了の印が remote に載る。
  - 完了済みの回は飛ばし、`--force` だけが流し直して `forced` を残す。
  - 期限内の「実行中」の印は飛ばし、期限切れの印は取り直す。
  - remote に届かないときは実行せず、警告と履歴を残す。
  - `sync` が無効なら作業ツリーに書く。
  - `register branch-merge` が記録を取り込み、写しを片づける。
- 単体テスト `cli:tests/src/routine/sync.test.ts`（回の名前・`lease_ttl`・push の拒否の見分け）を足した。既存のテストで 3 本目のブランチを期待に足した（`sync-branches`・`sync-worktree-root`・`sync-lock-batch`・`branch-push`）。
- 再開（1 回目の親の検証で `typecheck` が失敗）: `cli:tests/src/routine/routine.test.ts` の履歴の鍵に `forced`、skip の内訳に `lease` を足した。schema との一致のテストが通るよう、`cli:docs/specdojo/schemas/v1/routine-run.schema.yaml` に `forced`（boolean）と `skip_reason` の `lease` を足し、データモデル `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml` と `cli:docs/ja/specdojo/guides/routine-operation-guide.md` にも同じ値を書いた。`npx tsc -b --noEmit` と `routine.test.ts`（39 件）が手元で通った。
- 同期と routine にかかわる結合テスト 34 ファイル（343 件）と、関係する単体テスト 84 ファイルが手元で通った。親の検証（`typecheck`・`lint-ts`・`test-unit`・`test-integration` と文書の検査）は runner が流す。

### 5.3. 残課題と判断

- _ASSUMPTION_: 「記録を作業ツリーに残さず」は、記録を毎回の記帳で専用ブランチへ commit・push し、作業ツリーの写しは `register branch-merge` の取り込みで片づける、と解した。写しを消さないのは、見張り（`orchestrator watch-scan`）が前の events と比べて差分だけを足すためで、消すと取り込みまで同じ止まりを毎回書き足す。次の行動: 写しを即座に消す要否は利用者が判断する。
- `runs/job/` は範囲の外のため、in-place の Job（`job-nightly-integration-tests` など）の run の記録は今までどおり作業ツリーに残る。次の行動: Job の run の記録の扱いを別の項目で決める。
- `watch/watch-control.json`（見張りの停止の印）も routine の範囲に入る。routine のブランチができた後は、`orchestrator watch-pause` などで変えた印を develop で直接 commit できず、次の `routine run` の記帳で送られる。
- prj-0001 の設定（`.specdojo/`）は変えていない。`sync.enabled: true` のため既定の `project/prj-0001/sync/routine` が使われ、設定の変更は要らない。反映の案は次のとおり。
  - cli を取り込んだ後、`specdojo update` などで prj-0001 の `tools/specdojo-pre-commit.mjs` を雛形に合わせる（`routine` のブランチを同期ブランチとして見分けるため）。GitHub Actions の雛形は既定の名前を `project/*/sync/**` で除くため変わらない。
  - routine のブランチは最初の `routine run` が作って push する。先に作るなら `specdojo register branch-push --project prj-0001 --sync routine` を承認を得て流す。
  - ブランチができる前に、作業ツリーに残る範囲の記録は develop で commit するか、最初の `routine run` で記帳する。ブランチができると develop での直接の commit は guard が止める。
  - 同じホスト名の複数の環境で cron を流すなら、`SPECDOJO_ROUTINE_HOST` で印のマシンの名前を分ける。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|設定リファレンス]]（`sync` のキー）
- [[specdojo:command-reference|コマンドリファレンス]]（`routine`・`register branch-merge`）
