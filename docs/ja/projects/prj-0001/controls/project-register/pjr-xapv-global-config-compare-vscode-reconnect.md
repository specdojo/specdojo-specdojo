---
specdojo:
  id: prj-0001:pjr-xapv-global-config-compare-vscode-reconnect
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-26T15:25:56Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-CMAN
---

# PJR-XAPV VS Code のつなぎ直しで、走行中の run を止めない

## 1. 概要

agent の起動前後の Git の全体設定の比較が、VS Code の認証の設定の書き直しで run を止める見込み。比べない範囲の判断を待つ。

## 2. 入力

- indie の承認（2026-12-27）: VS Code のつなぎ直しで変わる認証の設定（credential.helper の、VS Code の決まった形から決まった形への変化）だけを見逃す。ほかの項目と、ほかの形への変化は今までどおり見つける。実測した形: !f() { `<home>`/.vscode-server/bin/`<40 桁の commit>`/node /tmp/`vscode-remote-containers-<UUID>.js` git-credential-helper `$*;` }; f

## 3. 完了条件

- 始める前に、利用者（indie）が比べない範囲を決めてある。
- VS Code のつなぎ直しで `credential.helper` の値（接続ごとの UUID を含む）が変わっても、走行中の run が `global-config` で止まらない。ほかの項目の書き換えは今までどおり見つける。
- 見逃す範囲を広げすぎないよう、VS Code の決まった形から決まった形への変化だけを除く案と、項目ごと除く案を比べ、選んだ理由を書いてある。
- 変更履歴のファイル（この項目で明示した場合を除く）・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘の場所を読み、今の動きを確かめる | DEV  | open |      |
| 2   | 直してテストを足す                   | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
