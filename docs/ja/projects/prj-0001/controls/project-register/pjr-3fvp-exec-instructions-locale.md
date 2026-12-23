---
specdojo:
  id: prj-0001:pjr-3fvp-exec-instructions-locale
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
  registered_at: "2026-12-23T12:58:52Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:18:04Z"
  conclusion: output_locale が en のとき、plan・result・review を英語の雛形から作る。日本語と英語のどちらの文書も設定に依らず読み取る
  derived_from:
    - PJR-CYHR
---

# PJR-3FVP agent への指示書と計画書の言語を output_locale で選び、英語の計画書も runner が読めるようにする

## 1. 概要

英語の設定でも exec plan の計画書と agent への指示が日本語になる。output_locale が en のときに英語の雛形を使い、runner が英語の見出しと文も正しく読めるようにする

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- exec の雛形は CLI の版と対になる資源で、いまは `kata_locale` でも切り替わらない（cli の src/shared/template-resolution.ts）
- 言語の選び方は PJR-E83H の決定（`output_locale`、最上位、既定は ja）に従う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 設定の `output_locale` が `en` のとき、`exec plan`・`exec run` が英語の雛形（`docs/en/specdojo` の下の exec-templates。日本語版と同じファイル名）から plan・result・review の文書を作る。英語の雛形が無いものは日本語の雛形で作り、そのことを画面で知らせる。`ja` と設定なしの動きは変わらない。
- CLI が plan・result に差し込む文（いま `cli:src/exec/plans-planning.ts`・`cli:src/exec/plans-generation.ts`・`cli:src/exec/plans-storage.ts`・`cli:src/exec/plans-kata-findings.ts`・`cli:src/exec/register.ts`・`cli:src/exec/results.ts`・`cli:src/exec/watch-diagnosis.ts` などに日本語で直接書かれているもの）が、言語ごとのメッセージの表から出る。
- runner が plan・result・個票の見出しや文を読み取って動く箇所をすべて洗い出し、一覧を対応結果に書く。英語の見出しと文でも、日本語と同じ判断になる。少なくとも次を確かめる: 変更の範囲の読み取り（`cli:src/exec/run/change-scope.ts`。対象の章だけを読むことと、「変えない」と書いた文のパスを範囲から外すこと。英語の do not change などの書き方も含む）、result の雛形の置き換えと残った目印の検査、review の結果の判定、執行者の報告の読み取り。
- 読み取りは設定に依らず、日本語と英語のどちらの文書でもできる。途中で設定を変えても、前に作った plan・result・個票をそのまま再開できる。
- レビューの観点の既定の一覧（日本語版は `docs/ja/specdojo/defaults` の下の pm-review-viewpoints.yaml）を英語でどう出すかを決めて実装し、理由を対応結果に書く。
- 英語の雛形の見出しとして使う語を、日本語の見出しとの対応の表でコードに 1 か所だけ持つ。後の英訳の項目がそれに従えるよう、対応の表の場所を対応結果に書く。この項目では、動きの確かめに要る分の英語の雛形（登録簿の項目の実行に使うもの）だけを仮に置く。残りの英訳は次の項目で行う。
- テストで、`output_locale` が `ja`・`en`・未設定の場合の plan・result の言語、英語の個票と plan での範囲の読み取り、雛形が無いときの扱い、配布の package に英語の雛形が入ることを確かめる。
- 設定リファレンスとコマンドリファレンスの説明を、日本語版と英語版の両方で合わせる。
- 用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ                                                  |
| --- | -------------------------------------------------- | ---- | ---- | ----------------------------------------------------- |
| 1   | 読み取る箇所を洗い出し、言語の対応の表を決める     | DEV  | done | 一覧と表の場所は対応結果に記載                        |
| 2   | 雛形の選び方と差し込む文を直す                     | DEV  | done | 英語の雛形は登録簿の項目の実行に要る 7 件だけを仮置き |
| 3   | 英語の文書の読み取りを直し、テストと説明を合わせる | DEV  | done | テストの実行は親の検証に任せる                        |

## 5. 対応結果

### 5.1. 実施内容

- `output_locale: en` のとき、`exec plan`・`exec run` は `cli:docs/en/specdojo/exec-templates/` の同じ名前の雛形から plan・result・review を作る。英語の雛形が無いものは日本語の雛形で作り、標準エラー出力で知らせる。差し込む文と共通規約の言語は、実際に使った雛形の言語に合わせる。1 つの文書に 2 つの言語を混ぜないためである。
- CLI が plan・result に差し込む文を、`cli:src/exec/messages/` と `cli:src/shared/messages/` の言語ごとの表へ移した。見張りの診断の指示も同じ表から出る。
- 文書の読み取りは設定を見ず、常に日本語と英語の両方の書き方を受け付ける。
- 英語の雛形として仮に置いたもの: `xep-register-template.md`・`xep-register-investigate-template.md`・`xp-common-conventions-template.md`・`xep-common-conventions-template.md`・`xer-template.md`・`xrr-template.md`・`xrp-register-post-run-template.md`。
- 設定リファレンスと、コマンドリファレンスの exec・setup を、日本語版と英語版の両方で直した。
- 日本語の直書きを見つける検査 `cli:tools/check-japanese-literals.mjs` の除外を `cli:src/catalog/plan-prompt.ts` だけに減らし、`cli:CONTRIBUTING.md` の説明を合わせた。

### 5.2. 見出しの対応の表

- plan・result の見出しの対応の表は `cli:src/shared/document-headings.ts` の 1 か所にある。個票の見出しは、以前からある `cli:src/register/ticket-headings.ts` が持つ。
- 残りの雛形を英訳するときは、この表の英語の見出しに従う。新しい見出しが要るときは、先に表へ足す。`cli:tests/src/shared/document-headings.test.ts` が雛形との一致を検査する。

### 5.3. レビューの観点の英語の出し方

- 判定の設定（役割・評価の仕方・重大度・対象の文書の種類など）の正本は、日本語版の `pm-review-viewpoints.yaml` のままとする。英語版 `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml` は 28 観点の `id`・`title`・`check` だけを持ち、plan に観点を表示するときに文を差し替える。
- 理由: 設定を 2 か所に持つと、言語によって判定がずれるおそれがある。また、grade に英語の文を使うと採点の指示とハッシュが変わり、言語を切り替えただけで過去の採点が古い扱いになる。このため grade には使わない。
- プロジェクトが自分で書いた観点の文は差し替えない。英語版に無い観点は日本語のまま出し、画面で知らせる。

### 5.4. runner が読み取る箇所の一覧

今回直したもの:

| 箇所                                                          | 読み取るもの                           | 直した内容                                                                                                                                                                  |
| ------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cli:src/exec/run/change-scope.ts`・`change-scope-english.ts` | 変更の範囲                             | 対象の章を対応の表で選ぶ。do not・must not・never・unchanged・leave as is・no changes to・without changing などで変えないと書いたパスを外す。文末のピリオドをパスに含めない |
| `cli:src/exec/results.ts`                                     | result の章と残った目印                | 両言語の見出しと必須の節を見る                                                                                                                                              |
| `cli:src/exec/review-result-decision.ts`                      | review の判定と記入の案内              | 両言語の案内の文を見る                                                                                                                                                      |
| `cli:src/exec/plans-generation.ts`                            | retrofit の雛形の文                    | 読み替える文を言語ごとに持つ                                                                                                                                                |
| `cli:src/exec/reporter.ts`                                    | 執行者の報告のうち確認できなかった範囲 | 両言語の語を挙げて読む                                                                                                                                                      |
| `cli:src/shared/package-paths.ts`                             | 共通規約の写し                         | 写しの言語を見分ける                                                                                                                                                        |

以前から両言語を読めるもの（変更なし、または見出しの参照だけを確認）:

- 個票と完了条件: `cli:src/register/ticket-headings.ts`・`cli:src/register/input.ts`・`cli:src/exec/register.ts`
- 申し送りと統合: `protection-handoff.ts`・`handoff.ts`・`worktree-ops-commit.ts`・`repo-trace.ts`
- 見張りと夜間の実行: `watch-scan.ts`・`watch-diagnosis.ts`・`smoke.ts`・`cli:src/orchestrator/night.ts`

言語に依らないもの:

- `- verdict:` の行: `register-post-review.ts`・`run/job.ts`・`review-completion.ts`
- 執行者の報告の目印と JSON: `evidence.ts`・`executor-outcome-checks.ts`
- plan の frontmatter と、共通規約の写しの目印: `plan-conventions.ts`
- 検査の結果と大きさの指標: `parent-validation.ts`・`reporter-repair.ts`・`trial-core.ts`・`grade/size-metrics.ts`
- vscode には変更が要る箇所が無かった。

英語の範囲の読み取りは、変えないと言い切れない書き方のパスを範囲に残す。ほかの実行との重なりを見落とさないためである。

### 5.5. テスト

- 追加: `plan-output-locale.test.ts`（`ja`・`en`・未設定の言語と、雛形が無いとき）、`document-headings.test.ts`、`viewpoints-locale.test.ts`。
- 追記: `change-scope.test.ts`（英語の個票と plan の範囲）、`run.test.ts`、`reporter.test.ts`、`review-result-decision.test.ts`、`exec-run-locale.integration.test.ts`、`package-distribution.integration.test.ts`（配布の package に英語の雛形が入ること）。
- 再開後の直し: 模擬の agent（`cli:tests/src/exec/register-pipeline-e2e-fixture.ts`）が共通規約を日本語の文だけで探していたため、日本語と英語の両方を受けるようにした。`exec-run-locale.integration.test.ts` では英語の規約だけを受けるように絞り、英語の規約が渡っていることも確かめる。
- 統合先との同期の後、英語版の設定リファレンスの原文のハッシュ値を日本語版から計算し直した。本文には、この項目と PJR-SPYN の両方の変更が残っている。
- 執行者はこれらのテスト・型検査・ESLint を流していない。親の検証で確かめる。

### 5.6. CHANGELOG に書く事項

- `output_locale: en` のとき、登録簿の項目の plan・result・review を英語の雛形から作る。英語の雛形が無いものは日本語で作り、標準エラー出力に知らせる。
- 見張りの診断の指示も `output_locale` の言語で出す。
- 日本語と英語のどちらの文書も設定に依らず読み取る。途中で設定を変えても再開できる。
- 英文で変えないと書いたパスを、変更の範囲から外す。

### 5.7. 残課題

- 残りの exec-templates の英訳は、次の項目で行う。それまでは日本語で作られる。
- 次のものは `output_locale: en` でも日本語のまま: 採点の指示（`cli:src/grade/plan.ts` など）、`cli:templates/` の下の agent の定義、オーケストレーターへの合図、`catalog plan prompt`、plan に載る `cli:src/schedule/strategy-profiles.ts` の説明文、`register add --input` が足す入力の章の見出し。
- `kata list` は日本語版の exec-templates だけを並べる。
- `cli:lefthook.yml` の `test` は、日本語版の exec-templates を変えたときだけ動く。保護された設定のため変えていない。`docs/en/specdojo/exec-templates/**` を glob に足すことを提案する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 派生元
- [[prj-0001:pjr-e83h-output-locale-name]]: 言語の選び方の決定
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: `output_locale` の説明
- [[specdojo:command-reference-exec]]: `exec plan`・`exec run` の言語の説明
