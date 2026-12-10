---
specdojo:
  id: prj-0001:pjr-k02q-split-large-src-files
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-09T12:03:15Z"
  completed_at: "2026-12-10T22:13:24Z"
  conclusion: 3 件を 8 ファイルに分け、cli の develop へ取り込んだ（518c767）。残りの 6 件は別の todo で扱う
  derived_from:
    - PJR-4FZY
---

# PJR-K02Q 1,000 行を超える src のファイルを分ける

## 1. 概要

NAM-10。1,000 行を超える src のファイル 9 件のうち、大きい 3 件（specdojo-config.ts・reporter.ts・dashboard.ts）を責務ごとに分ける。残りの 6 件は別の項目へ

## 2. 入力

- 4FZY の対応結果「NAM-10 の分ける候補」に 9 件の一覧がある
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 今回は、NAM-10 の 9 件のうち `src/shared/specdojo-config.ts`（1,279 行）・`src/exec/reporter.ts`（1,154 行）・`src/dashboard/dashboard.ts`（1,132 行）の 3 件を分ける。残りの 6 件は、この個票の対応結果に次に分ける候補として残す。
- 分けた後の各ファイルが、ESLint の `max-lines`（空行・コメントを除く 1,000 行）に当たらない。分け方は責務ごとにし、分けた先のファイル名と責務を対応結果に表で書く。
- 動きを変えない。公開している関数・型の名前と import の入口（既存の import のパスからの再 export を含む）を保ち、呼び出し側の変更は import の付け替えだけにする。テストの期待値は変えない。
- 分けたファイルが `eslint.config.js` の `srcFeatureDirectories` などの決まりに合う。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業                                                                   | 担当                  | 状態 | メモ                                                              |
| --- | ---------------------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------- |
| 1   | `specdojo-config.ts`・`reporter.ts`・`dashboard.ts` を責務ごとに分ける | executor              | done | 分けた先は対応結果                                                |
| 2   | 分けた後の max-lines とテストの不変を確かめる                          | specdojo-orchestrator | done | 2026-12-10 夜。対応結果の「オーケストレーターの確かめ」           |
| 3   | cli の develop へ取り込み、dist を作り直す                             | specdojo-orchestrator | done | cli develop へ `518c767` で取り込み、dist を作り直した（未 push） |

## 5. 対応結果

2026-12-10 の executor の run で、`specdojo-cli` の 3 件を分けた。どれも、処理の本体を動かさずに範囲ごと別のファイルへ移し、元のファイルから公開していた関数・型を再 export した。呼び出し側・テストは変えていない。`specdojo-specdojo` はこの個票だけを変えた。

### 5.1. 分けた先のファイルと責務

行数は空行・コメントを含むファイル全体の行数で、どれも 1,000 行より少ない。

| ファイル                                        | 行数 | 責務                                                                                                                                      |
| ----------------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `src/shared/specdojo-config.ts`                 | 991  | 設定の型、`specdojoRootDir`・`loadConfig`・`writeConfig`、`repos`・`external_projects`・`sync` の検証。下の 3 ファイルの公開名を再 export |
| `src/shared/specdojo-project-paths.ts`          | 86   | `base_path` を当てた project の文書の置き場（`getProject*Path`・`getProjectContext`・`getProjectRepos`）                                  |
| `src/shared/specdojo-members.ts`                | 353  | 人と agent の名簿の読み込みと schema の検証、agent の別名、登録簿・exec の記帳者の確認                                                    |
| `src/shared/specdojo-config-commands.ts`        | 304  | `config`・`project` のコマンドの登録と、設定から作る `.gitignore` の配置（`projectGitignoreLayout`）                                      |
| `src/exec/reporter.ts`                          | 652  | reporter に渡す evidence の絞り込み、結果の事実の導出、reporter の prompt と形式の再試行。適用判定の公開名を再 export                     |
| `src/exec/reporter-validation-applicability.ts` | 748  | executor の検証の適用判定（変更の種類・package.json の script と依存・プロダクトリポジトリ・catalog）と、委譲・合成コマンドの充足の判定   |
| `src/dashboard/dashboard.ts`                    | 951  | dashboard の置き場の解決、各節の Markdown の描画、書き出しとコマンドの登録。下のファイルの公開名を再 export                               |
| `src/dashboard/action-required.ts`              | 397  | 要対応の一覧（review・decision・waiting・人のタスク・blocked）、着手候補の順位付け、個票・タスクへのリンク                                |

- 新しいファイルはすべて既存の機能のディレクトリ（`shared`・`exec`・`dashboard`）の中に置いたため、`eslint.config.js` の `srcFeatureDirectories` と向きの決まりは変わらない。`src/shared` の 3 ファイルは `src/shared` の中だけを読む。
- 循環を避けるため、新しいファイルは元のファイルから型だけを読む。例外の `specdojo-config-commands.ts` は `loadConfig` などを読み、元のファイルがそれを再 export する。この形の循環は分ける前から `viewpoints-scaffold.ts` などとの間にあった。
- 元のファイルの中で私的だった関数のうち、分けた先から元のファイルへ返すものだけを export にした（`assertProtectedAgentMembersPath`・`isProjectConfig`・`normalizeValidationCommand`・`dateOnlyMs` など）。これらは元のファイルからは再 export しない。

### 5.2. 次に分ける候補

4FZY の一覧（[[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]] の「NAM-10 の分ける候補」）の残りの 6 件。行数は 4FZY のときの `max-lines` の数え方による。

| ファイル                            | 行数  |
| ----------------------------------- | ----- |
| `src/exec/run/job.ts`               | 1,101 |
| `src/exec/run/schedule-task.ts`     | 1,087 |
| `src/register/create-commands.ts`   | 1,058 |
| `src/exec/run/register-worktree.ts` | 1,054 |
| `src/exec/results.ts`               | 1,020 |
| `src/exec/parent-validation.ts`     | 1,018 |

### 5.3. 残課題

- executor の sandbox では ESLint・Vitest・tsc を起動できなかったため、`max-lines` に当たらないこと、未使用の import が無いこと、テストが通ることは親の検証（`cli:typecheck`・`cli:lint-ts`・`cli:test-unit`・`cli:test-integration`）で確かめる。
- 成果物カタログ（`dct-system-design.yaml`・`dct-data-flow.yaml` など）の参照が `cli:src/shared/specdojo-config.ts`・`cli:src/dashboard/dashboard.ts` を指したままになる。名簿・コマンド・要対応の一覧の処理は分けた先のファイルに移ったため、参照の付け替えと hash の取り直しを [[prj-0001:pjr-8fg8-catalog-evidence-refs-implementation|PJR-8FG8]] で合わせて扱う。

- オーケストレーターの確かめ（2026-12-10 夜）: cli の `feature/split-large-src-files` を一時の worktree に取り出し、分けた 8 ファイル（`specdojo-config.ts`・`specdojo-config-commands.ts`・`specdojo-members.ts`・`specdojo-project-paths.ts`・`reporter.ts`・`reporter-validation-applicability.ts`・`dashboard.ts`・`action-required.ts`）に ESLint の `max-lines`（1,000 行、空行・コメントを除く）を当てて、当たらないことを確かめた。`tests/` の差分は無く、テストの期待値は変わっていない。親の検証（`typecheck`・`lint-ts`・`test-unit`・`test-integration`）は run で通った。develop への取り込みは朝に利用者が確かめてから行う。

- 取り込みの確かめ（オーケストレーター、2026-12-11）: cli の develop へ `518c767` で `--no-ff` で取り込み、`npm run build` で dist を作り直した。取り込んだ develop で `tsc --noEmit` が通り、`vitest run tests/src` は 367 ファイル・5,841 件が通った（3 件は skip）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]: 分ける候補の一覧の出どころ。
- [[prj-0001:pjr-8fg8-catalog-evidence-refs-implementation|PJR-8FG8]]: カタログの参照の付け替えの追跡先。
