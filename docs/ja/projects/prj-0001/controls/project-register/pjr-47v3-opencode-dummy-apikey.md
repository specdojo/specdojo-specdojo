---
specdojo:
  id: prj-0001:pjr-47v3-opencode-dummy-apikey
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-22T02:44:11Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-Y7DE
---

# PJR-47V3 OpenCode の設定例のダミーの API キーの書き方を直す

## 1. 概要

tsd-ollama-opencode・tsd-omlx-opencode の設定例の認証情報の形をしたダミー値が、採点の記録の秘密の検査に当たって採点が残せないため、検査を弱めずに済む書き方に直す

## 2. 入力

- 2026-12-22 の採点（deliv-r2・r5・r6）で、この 2 文書の記録が evidence-secret-scan に当たって commit されなかった。検査は回避しない

## 3. 完了条件

- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md` と `tsd-omlx-opencode.md` の設定例にある `"apiKey": "not-needed"` のような、認証情報の形をしたダミーの値の書き方を直す。採点者がこの行を指摘に引用すると、採点の記録が commit 前の秘密の検査（`evidence-secret-scan`）に当たり、2026-12-22 に 3 回、採点が残せなかった。
- 検査の決まり（`cli:src/` の evidence の秘密の検査）を読み、検査を弱めずに済む書き方を選ぶ。例: opencode の設定が環境変数の参照を受け付けるならそれを使う、または値をプレースホルダにしてダミーであることを本文で説明する。今の `opencode.json` の実物（`project:opencode.json`）と食い違わないことを確かめる。
- ダミーの値が、認証を持たない Ollama・oMLX に対して SDK の必須の項目を満たすためのものだと、本文に書く（採点の指摘）。
- 検査の決まり自体は変えない。変えたほうがよいと判断したら、案を対応結果に書く。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
