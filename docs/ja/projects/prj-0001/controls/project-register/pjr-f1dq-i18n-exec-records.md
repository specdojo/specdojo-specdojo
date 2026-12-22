---
specdojo:
  id: prj-0001:pjr-f1dq-i18n-exec-records
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T00:10:23Z"
  due_on: "2026-12-26"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sol-executor at 2026-12-22T00:18:23.117Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
