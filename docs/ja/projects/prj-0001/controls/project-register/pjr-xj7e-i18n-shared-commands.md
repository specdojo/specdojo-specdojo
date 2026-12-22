---
specdojo:
  id: prj-0001:pjr-xj7e-i18n-shared-commands
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T02:34:58Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-C0HH
---

# PJR-XJ7E 共通の処理とコマンドの入口の表示を英語でも作れるようにする

## 1. 概要

shared・commands・migrations に残る利用者に見える固定の文を言語ごとの表へ分け、src 全体を日本語の固定の文の検査の対象に入れる

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/shared/`・`cli:src/commands/`・`cli:src/migrations/` と、ほかに検査の対象に入っていない `cli:src/` の直下のファイル。利用者に見える日本語の固定の文（画面の表示とエラー、コマンドの説明、作る文書の見出し・表の列・説明）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。土台の言語の表そのもの（日本語の表）は対象外。
- agent への指示の文（plan・prompt の本文、共通の規約、agent へ渡す文）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。読み取りだけに使う語と記号も、理由を付けて外す。どれを外したかを対応結果に書く。
- `--help` の説明の言語をどうするか（今の英語のままか、設定で切り替えるか）は、今の実装を確かめて対応結果に書く。切り替えない場合は、変えない。
- 英語の設定で代表のコマンドを流し、画面の表示と作る文書に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを日本語の固定の文の検査の対象に入れ、`cli:src/` の全体が検査の対象になることを確かめる。1 日の run に収まらないと分かったら、移し終えたものを対応結果に書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
