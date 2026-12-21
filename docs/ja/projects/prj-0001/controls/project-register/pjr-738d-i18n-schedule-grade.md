---
specdojo:
  id: prj-0001:pjr-738d-i18n-schedule-grade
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
  registered_at: "2026-12-21T22:50:42Z"
  due_on: "2026-12-26"
  block_reason: "parent validation failed: cli:lint-ts"
  derived_from:
    - PJR-C0HH
---

# PJR-738D Schedule と採点の表示を英語でも作れるようにする

## 1. 概要

schedule と grade が作る文書と画面の固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- `cli:src/schedule/` と `cli:src/grade/` の、利用者に見える日本語の固定の文（生成する文書の見出し・表の列・説明、画面の表示とエラー）を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- agent への指示の文（採点者や executor に渡す prompt・plan の本文、strategy の既定の指示文など）は範囲の外とし、日本語のまま残す（PJR-BRCG の決定）。どれを外したかを対応結果に書く。
- 採点の記録（`grade/results` などの YAML）の項目名と値の形は変えない。記録の中の、人が読む説明の文だけを対象にする。
- 英語の設定で `schedule build`・`grade` の表示や文書を作るコマンドを流し、作った文書と画面の表示に日本語の固定の文が残らない（成果物や採点のデータの日本語は残ってよい）。
- 移し終えたフォルダを、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。報告の validations では、全件のテストを `not_applicable` とし、理由に「親の検証が流す」と書く（`not_run` は runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
