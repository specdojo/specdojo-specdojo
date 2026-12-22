---
specdojo:
  id: prj-0001:pjr-jbhr-i18n-exec-run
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
  registered_at: "2026-12-22T02:03:45Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:34:41Z"
  conclusion: exec の実行の段が result に書く文、smoke の待ちの理由、見張りの朝報告を output_locale で英語でも作れるようにし、src/exec 全体を検査の対象に入れた。
  derived_from:
    - PJR-C0HH
---

# PJR-JBHR 実行の段と見張りの朝報告の表示を英語でも作れるようにする

## 1. 概要

exec の実行の段（親の検証・統合など）と見張りの朝報告の画面の表示・runner が書く文を言語ごとの表へ分け、設定で英語を選べるようにする（agent への指示は除く）

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/exec/` のうち、PJR-F1DQ の対応結果の「次の項目に残るファイル」に挙げた、実行の段の表示と runner が result に書く文、見張りの朝報告（`watch-*.ts`）。利用者に見える日本語の固定の文を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（plan の本文、executor・reporter・診断の agent へ渡す文、exec-templates、共通の規約）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。PJR-F1DQ が外したものに加えて、どれを外したかを対応結果に書く。
- runner が result や個票に書く文のうち、後で読み戻すもの（見出し・目印）は、両方の言語の形を読めるようにする。記録の項目名と値の形は変えない。
- 英語の設定で、実行の段と朝報告を代表して流し（agent は偽のスクリプトでよい）、画面の表示と書く文書に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたら `cli:src/exec` を日本語の固定の文の検査の対象に入れる。agent への指示のファイルは、理由を付けて除外の一覧に載せる。1 日の run に収まらないと分かったら、移し終えたファイルを対応結果に書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                                                 | 担当 | 状態 | メモ                                                                                               |
| --- | -------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                         | DEV  | done | `cli:tests/fixtures/exec-run-locale/ja-*.snap`                                                     |
| 2   | 実行の段の表示と runner が result に書く文を表へ移し、英語の表を作る | DEV  | done | `cli:src/exec/messages/`                                                                           |
| 3   | 見張りの朝報告・記録・画面の文を表へ移す                             | DEV  | done | `cli:src/exec/watch-*.ts`、`cli:src/orchestrator/watch-scan.ts`                                    |
| 4   | 読み戻す見出しと文を、両方の言語で読めるようにする                   | DEV  | done | 引き継ぎ・トレーサビリティ・診断の節、review の判定など                                            |
| 5   | 英語の設定で実行の段と朝報告を流し、言語をテストで固定する           | DEV  | done | `cli:tests/src/exec/exec-run-locale*.test.ts`、`cli:tests/src/exec/review-result-decision.test.ts` |
| 6   | `cli:src/exec` を日本語の固定の文の検査の対象に入れる                | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                            |
| 7   | 設定とコマンドの説明を直す                                           | DEV  | done | 設定リファレンス、コマンドリファレンス（exec・orchestrator）                                       |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`exec run` で runner が result に書く文、`exec smoke` が起票する待ちの理由、`orchestrator watch-scan` の朝報告・記録・画面の文が英語になる。
- 日本語の出力は、変える前の実装で作った期待値と 1 文字も変わらない。期待値を作らなかった review の失敗と判定の文、診断の決まった文は、変える前の文面をテストに直接書いて確かめた。
- 英語の設定では、偽の agent で複数リポジトリの統合、保護された設定の変更による停止、診断つきの見張りを CLI の経路で流し、CLI が作る文に日本語が残らないことをテストで固定した。
- 前の言語で書いた result の引き継ぎ・最上位の新規ファイル・トレーサビリティの章は、設定を切り替えた後も二重にならずに更新できる。朝報告は、前の言語で書いた記録の決まった文も報告の言語に直して載せる。
- 記録の項目名と値の形は変えていない。
- `cli:src/exec` の全体を検査の対象に入れた。次の項目に残るファイルはない。

### 5.1. 移し終えたファイル

いずれも `cli:src/exec/` の下にある。

- 実行の段と result: `agent-git-state.ts`、`agent-protected-config.ts`、`protection-handoff.ts`、`handoff.ts`、`mechanical-result.ts`、`repo-integration.ts`、`repo-trace.ts`、`reporter-validation-applicability.ts`、`result-reporter-body.ts`、`results.ts`、`review-kata.ts`、`smoke.ts`、`worktree-ops-commit.ts`、`run/change-scope.ts`、`run/job.ts`、`run/job-command.ts`、`run/register-post-review.ts`
- 見張り: `watch-control.ts`、`watch-diagnosis.ts`、`watch-remedy.ts`、`watch-scan-classify.ts`、`watch-scan.ts`
- 新しく分けたもの: `review-result-decision.ts`（job の review と統合後 review が同じ形で書く判定の文）

### 5.2. agent への指示などとして外したもの

PJR-BRCG の決定により日本語のまま残した。

- ファイルごと除外の一覧に載せたもの（plan の本文だけのファイル）: `plans-core.ts`、`plans-generation.ts`、`plans-kata-findings.ts`、`plans-planning.ts`、`plans-storage.ts`、`run/resume-notes.ts`
- 理由のコメントを付けて一部だけ外した、agent へ渡す文: `register.ts`、`reporter.ts`、`run/agent.ts`、`run/schedule-prepare.ts`、`run/job.ts` と `run/register-post-review.ts` の plan の名前、`review-kata.ts` の追加完了条件、`results.ts` の記入の案内、`watch-diagnosis.ts` の診断の指示
- 出力せず、読み取るだけの語と記号: `parent-validation.ts`、`reporter-repair.ts`、`result-reporter-body.ts`、`results.ts`、`review-result-decision.ts`、`smoke.ts`、`run/change-scope.ts`
- exec-templates と共通の規約

### 5.3. 申し送り

- result の雛形（exec-templates）は日本語だけなので、reporter の本文に置き換わる前の result と、executor が止まった result には、英語の設定でも雛形の日本語が残る。
- 診断の agent には日本語で答えるよう指示しているため、朝報告に転記する診断案は、英語の設定でも日本語になることがある。
- 何も検査しない一時ファイル `cli:tests/tools/zz-list-tmp.test.ts`（PJR-F1DQ の申し送り）がまだ残っている。この項目では触っていない。
- 言語の設定の名前は PJR-E83H の決定まで `output_locale` のままとした。

### 5.4. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo exec run` が result に書く見出し・注記・引き継ぎと、`specdojo orchestrator watch-scan` の朝報告・記録・画面の表示も英語で書きます。plan と agent への指示は日本語のままです。設定していない場合の出力は変わりません（PJR-JBHR）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-f1dq-i18n-exec-records|PJR-F1DQ]]（対象のファイルを引き継いだ項目）
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]（agent への指示を日本語のまま残す決定）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]（`exec run` の説明）
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（orchestrator）]]（`watch-scan` の説明）
