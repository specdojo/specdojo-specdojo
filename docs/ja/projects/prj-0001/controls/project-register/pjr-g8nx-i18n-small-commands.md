---
specdojo:
  id: prj-0001:pjr-g8nx-i18n-small-commands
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
  registered_at: "2026-12-21T23:24:13Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-C0HH
---

# PJR-G8NX 小さなコマンド群の表示を英語でも作れるようにする

## 1. 概要

coordinator・update・notice・routine・build・kata・review・job・doctor・init など小さなフォルダの固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- 対象: `cli:src/` の `coordinator`・`update`・`notice`・`routine`・`build`・`kata`・`review`・`job`・`doctor`・`init`・`git`・`agent`・`watch`・`deliverable`・`project` の各フォルダ（`specdojo.ts` の直下の表示を含む）。利用者に見える日本語の固定の文（生成する文書の見出し・表の列・説明、画面の表示とエラー）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（plan・prompt の本文、reporter や executor へ渡す文）と、移行のお知らせの本文（notice の中身）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- `cli:src/init/init.ts` が成果物カタログの題名を日本語の形でだけ読む点（PJR-738D の申し送り）を、英語の形でも読むように直す。
- 英語の設定で、対象のフォルダのコマンドを代表して流し、画面の表示と作る文書に日本語の固定の文が残らないことをテストで固定する。日本語の出力は、変える前の実装で作った期待値と変わらないことをテストで確かめる。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。範囲が 1 日の run に収まらないと分かったら、移し終えたフォルダだけを検査の対象に入れ、残りを対応結果の申し送りに書いて完了としてよい。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
