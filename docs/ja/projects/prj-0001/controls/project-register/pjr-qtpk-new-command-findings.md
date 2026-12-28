---
specdojo:
  id: prj-0001:pjr-qtpk-new-command-findings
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
  registered_at: "2026-12-28T06:00:06Z"
  due_on: "2026-12-30"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> fable-executor at 2026-12-28T07:14:37.281Z"
  derived_from:
    - PJR-5YE6
---

# PJR-QTPK 0.23.0 の新しいコマンドで見つかった不具合を直す

## 1. 概要

英語の型を確定できない、一括の更新で行番号のキーを引用符で囲まないと拒否される、などを、0.23.0 の公開の前に直す。

## 2. 入力

- 由来は PJR-5YE6 の対応結果の F1〜F8 と U1〜U6。入れる版は 0.23.0
- オーケストレーターが 2026-12-28 に使い捨てのリポジトリで試した結果。F1 は起きない（併用はどれも、別の検査が記帳の前に拒否する）。U1 と U4 は起きる。U2 は、単体と同じ文で拒否される。U3 は、run の統合先の記録を使うため当たらない
- U4 の再現は、`init --kata-locale en` の後に `kata eject --id specdojo:bac-rulebook` と `specdojo:bac-sample` を流し、`status` を `draft` にして `kata confirm bac` を流すと「no rulebook with this name」で止まる。日本語の設定では確定できる

## 3. 完了条件

- `kata_locale` が `en` のリポジトリで、英語の置き場の型を `kata confirm` で確定できる。日本語の正本と英語の訳の両方があるときは、今までどおり正本だけを上げ、訳のハッシュを合わせる
- `register update --batch` の `work_rows` で、`no: 1` を引用符なしで書いても行を選べる。リファレンスの例と注意も合わせてある
- `wait-checks` が、`gh` の 1 回の呼び出しの時間切れだけでは待機を終えず、失敗のログを取れなくても検査の失敗を示す番号で終わる
- 「検査が落ちた」「検査を聞けなかった」「送信が失敗した」を、終了コードで区別できる。`--checks-timeout` などを `--wait-checks` なしで指定すると拒否し、時間は `<duration>` の書き方でも渡せる
- `kata confirm` が途中で落ちたときに、確定の記録の無い `ready` が残らないか、残ったことを次の実行で知らせる。引数と設定の誤りは標準エラーに出す
- 併用の拒否について、リファレンスと `--help` の文が実際の動きと合っている
- どれもテストで確かめてある。リファレンスは日本語と英語を直し、英語版の翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
