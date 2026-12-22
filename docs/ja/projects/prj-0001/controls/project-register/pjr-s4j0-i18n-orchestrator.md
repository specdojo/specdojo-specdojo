---
specdojo:
  id: prj-0001:pjr-s4j0-i18n-orchestrator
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
  registered_at: "2026-12-21T23:52:59Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-C0HH
---

# PJR-S4J0 オーケストレーターの表示を英語でも作れるようにする

## 1. 概要

orchestrator と devcontainer の画面の表示・注意の文を言語ごとの表へ分け、設定で英語を選べるようにする（agent への合図と指示は日本語のまま）

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/orchestrator/` と `cli:src/devcontainer/`。利用者に見える日本語の固定の文（画面の表示とエラー、`orchestrator brief` の注意の文、`orchestrator handoff` が起票する項目に CLI が付ける文、生成する設定や文書の見出し）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。`orchestrator attach` が会話に入れる合図（`[specdojo]` で始まる行）や、起動時に agent へ渡す指示もこれに当たる。どれを外したかを対応結果に書く。
- `orchestrator brief --format json` の項目名と値の形（`stage`・`cautions` の `kind` など）は変えない。人が読む説明の文だけを対象にする。
- 英語の設定で `orchestrator brief`・`orchestrator handoff --dry-run` などを代表して流し、画面の表示に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。範囲が 1 日の run に収まらないと分かったら、移し終えたフォルダだけを検査の対象に入れ、残りを申し送りに書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
