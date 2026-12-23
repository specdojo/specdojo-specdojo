---
specdojo:
  id: prj-0001:pjr-3fvp-exec-instructions-locale
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T12:58:52Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:test-docs, cli:test-integration"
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

| No  | 作業                                               | 担当 | 状態 | メモ |
| --- | -------------------------------------------------- | ---- | ---- | ---- |
| 1   | 読み取る箇所を洗い出し、言語の対応の表を決める     | DEV  | open | -    |
| 2   | 雛形の選び方と差し込む文を直す                     | DEV  | open | -    |
| 3   | 英語の文書の読み取りを直し、テストと説明を合わせる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
