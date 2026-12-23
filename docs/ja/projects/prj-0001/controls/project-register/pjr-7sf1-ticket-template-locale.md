---
specdojo:
  id: prj-0001:pjr-7sf1-ticket-template-locale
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
  registered_at: "2026-12-23T13:17:56Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-CYHR
---

# PJR-7SF1 英語の設定で個票を英語の雛形から作り、init で選んだ言語を CLI の文にも使う

## 1. 概要

output_locale が en でも個票が日本語の雛形から作られ、init で英語を選んでも output_locale が設定されない。0.20.0 の英語の利用者が日本語の個票を受け取らないようにする

## 2. 入力

- PJR-3R7V で、個票の雛形の言語の切り替えは PJR-CYHR で扱うと決めて日本語に固定した。英語の雛形は用意できたので切り替える
- 2026-12-23 に PJR-WEY8 の案を確かめたときに見つかった
- 言語の選び方は PJR-E83H の決定（`output_locale`、最上位、既定は ja）に従う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 設定の `output_locale` が `en` のとき、`register add` が英語の雛形（英語版の `pjr-*-template.md`）から個票を作る。種類（todo・issue・decision・question・risk・change-request・note・epic・handoff）のすべてで確かめる。`ja` と設定なしの動きは変わらない。いまは `cli:src/register/core.ts` の `REGISTER_TEMPLATE_ROOTS` で日本語に固定している。
- 登録簿の個票を作るほかの入口（`orchestrator handoff`、`notice apply`、`init` が作る最初の項目など）も同じ決まりに従う。入口の一覧を対応結果に書く。
- 英語の個票で、`register add` の `--input`・`--section`・`--section-file`、`register update` の章と作業内容の表の直し、`close`（決定内容と承認の検査、作業内容の未記入の検査を含む）、`handoff` の章の更新が、日本語の個票と同じに動く。章の名前は日本語と英語のどちらでも指せる。`承認` と `Approval` の組が `cli:src/register/ticket-headings.ts` に無いので足す。
- 1 つの登録簿に日本語と英語の個票が混ざっていても動く。すでにある個票の見出しは書き換えない。
- `init` で英語を選んだ人が、手で設定を足さなくても、型と CLI の書く文の両方が英語になる。言語の質問は 1 回だけにし、`kata_locale` と `output_locale` の両方に書く。別々に決めたい人のために、オプションでは別に指定できるようにする。`ja` を選んだとき（既定）に作る設定と画面の流れは、質問の文のほかは変わらない。すでにある設定の `output_locale` は上書きしない。
- 前の決まりを固定しているテスト（`cli:tests/src/register/template-locale.test.ts`）は、新しい決まりに合わせて直し、理由を対応結果に書く。上のそれぞれをテストで確かめる。
- `init` と `output_locale` の説明を、`cli:docs/ja/specdojo/references/specdojo-config-reference.md`・`cli:docs/en/specdojo/references/specdojo-config-reference.md` と、コマンドリファレンスの `init`・`register` の日本語版・英語版で合わせる。英語の README と Quick Start の手順と食い違えば、直す案を対応結果に書く。
- agent への指示書と計画書の言語は別の項目（PJR-3FVP）で扱うので変えない。オーケストレーターの本文と配布の skill は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストも validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 個票を作る入口と読み取る箇所を洗い出す | DEV  | open | -    |
| 2   | 雛形の選び方と init の言語の質問を直す | DEV  | open | -    |
| 3   | テストと説明を合わせる                 | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
