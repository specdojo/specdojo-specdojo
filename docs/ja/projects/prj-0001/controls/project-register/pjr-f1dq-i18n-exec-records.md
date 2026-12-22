---
specdojo:
  id: prj-0001:pjr-f1dq-i18n-exec-records
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T00:10:23Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:02:26Z"
  conclusion: exec のガントチャートを output_locale で英語でも作れるようにした。記録と状態のコマンドの画面は、もともと英語だった。
  derived_from:
    - PJR-C0HH
---

# PJR-F1DQ 実行の記録と状態のコマンドの表示を英語でも作れるようにする

## 1. 概要

exec の status・validate・queue・events と状態を変えるコマンドの画面の表示を言語ごとの表へ分け、設定で英語を選べるようにする（実行の段と agent への指示は除く）

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/exec/` のうち、記録と状態を扱うコマンドの表示（`exec status`・`exec validate`・`exec queue`・`exec events` と、`claim`・`complete`・`release`・`reopen`・`resume` などの状態を変えるコマンド）の、利用者に見える日本語の固定の文（画面の表示とエラー、作る文書の見出し・表の列）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- `exec run` の実行の段（agent の起動・親の検証・統合）の表示と、見張りの朝報告（`watch-scan`）は、次の項目で扱う。この項目では変えない。どのファイルが次の項目に残るかを、対応結果に一覧で書く。
- agent への指示の文（plan・prompt の本文、共通の規約、executor・reporter・採点者へ渡す文、exec-templates）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- 記録（events・result・pipeline-state などの JSON・YAML・frontmatter）の項目名と値の形は変えない。
- 英語の設定で対象のコマンドを代表して流し、画面の表示に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- `cli:src/exec/` は 1 つのフォルダのため、この項目では検査の対象に入れなくてよい。移し終えたファイルの一覧を対応結果に書く。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                            | 担当 | 状態 | メモ                                                                                          |
| --- | --------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                    | DEV  | done | `cli:tests/fixtures/exec-records-locale/ja-*.snap`                                            |
| 2   | 対象のコマンドが作る文書の固定の文を表へ移し、英語の表を作る    | DEV  | done | `cli:src/exec/messages/`                                                                      |
| 3   | 設定の `output_locale` を `exec refresh` と `exec claim` に渡す | DEV  | done | `cli:src/exec/commands.ts`、`cli:src/exec/core.ts`                                            |
| 4   | 画面の表示と文書の言語をテストで固定する                        | DEV  | done | `cli:tests/src/exec/exec-records-locale.test.ts`                                              |
| 5   | 設定とコマンドの説明を直す                                      | DEV  | done | 設定リファレンス、コマンドリファレンス（exec）                                                |
| 6   | 一時ファイル `cli:tests/tools/zz-list-tmp.test.ts` を消す       | DEV  | open | executor の権限では削除できなかった。何も検査しない中身に替えた。人かオーケストレーターが消す |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`exec refresh` と `exec claim` が作るガントチャート（`gantt-chart*.md`・`gantt-chart*.svg`）の題・表の列・説明・進捗サマリーが英語になる。
- 対象のコマンドの画面の表示とエラーは、もともとどの設定でも英語で、移す日本語の文はなかった。代表の 38 回の実行を両方の設定で流し、日本語が出ないことをテストで固定した。
- 日本語の文書は、変える前の実装で作った期待値と 1 文字も変わらない。英語の文書には日本語が残らない。片方の言語で作った文書を、もう片方の設定で作り直すことも確かめた。
- 記録の項目名と値の形は変えていない。

### 5.1. 移し終えたファイル

- `cli:src/exec/schedule/progress.ts`
- `cli:src/exec/schedule/gantt-chart-scope.ts`
- `cli:src/exec/schedule/gantt-chart-render.ts`

### 5.2. 次の項目に残るファイル

いずれも `cli:src/exec/` の下にある。読み戻しの目印（正規表現）だけのものも含む。

- 実行の段の表示と、runner が result に書く文: `agent-git-state.ts`、`agent-protected-config.ts`、`protection-handoff.ts`、`handoff.ts`、`mechanical-result.ts`、`parent-validation.ts`、`repo-integration.ts`、`repo-trace.ts`、`reporter-repair.ts`、`reporter-validation-applicability.ts`、`result-reporter-body.ts`、`results.ts`、`review-kata.ts`、`smoke.ts`、`worktree-ops-commit.ts`、`run/change-scope.ts`、`run/job.ts`、`run/job-command.ts`、`run/register-post-review.ts`
- 見張りの朝報告: `watch-control.ts`、`watch-diagnosis.ts`、`watch-remedy.ts`、`watch-scan-classify.ts`、`watch-scan.ts`

### 5.3. agent への指示として外したもの

PJR-BRCG の決定により日本語のまま残した。

- plan の本文: `plans-core.ts`、`plans-generation.ts`、`plans-kata-findings.ts`、`plans-planning.ts`、`plans-storage.ts`、`register.ts`、`run/resume-notes.ts`、`run/schedule-prepare.ts`
- executor・reporter・診断の agent へ渡す文: `reporter.ts`、`run/agent.ts`、`watch-diagnosis.ts` の指示の部分、`review-kata.ts` の追加完了条件、`results.ts` の記入の案内
- exec-templates と共通の規約

### 5.4. 申し送り

- `cli:tests/tools/zz-list-tmp.test.ts` を削除する。前回の実行が文を数えるために作った一時ファイルで、成果物ではない。
- 言語の設定の名前は PJR-E83H の決定まで `output_locale` のままとした。

### 5.5. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo exec refresh` と `specdojo exec claim` が作るガントチャートの題・表の列・進捗サマリーも英語で書きます。設定していない場合の出力は変わりません（PJR-F1DQ）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]（`exec` の説明）
