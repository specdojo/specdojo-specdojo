---
specdojo:
  id: prj-0001:pjr-jbhr-i18n-exec-run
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
  registered_at: "2026-12-22T02:03:45Z"
  due_on: "2026-12-26"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
