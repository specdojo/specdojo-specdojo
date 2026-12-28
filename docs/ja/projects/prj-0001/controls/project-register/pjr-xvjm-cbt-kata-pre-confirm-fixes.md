---
specdojo:
  id: prj-0001:pjr-xvjm-cbt-kata-pre-confirm-fixes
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
  registered_at: "2026-12-28T00:37:47Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-docs"
  derived_from:
    - PJR-RS77
  commit_type: fix
  commit_scope: kata
---

# PJR-XVJM 契約テストの型 3 種の、確定の前の直しをする

## 1. 概要

道具の読み方と合わない例、sample の抜け、tag の文書 ID の書き方を、Fable のレビューに沿って直す。

## 2. 入力

- 由来: PJR-RS77（Fable による契約テストの型 5 種のレビュー）の対応結果の「直すことの一覧」と「確定の後に直せること」。場所と直し方の案はそこにある
- 進め方: indie が 2026-12-28 に承認した「Fable が読み、opus が直し、直した所を Fable が見直し、indie が確定する」の、直しの段である
- 対象: `cli:docs/ja/specdojo/` の `cbt-contracts`・`cbt-consistency`・`cbt-test-code` の型と、対応する英語版
- 入れる版: 0.23.0

## 3. 完了条件

- `cbt-contracts`: 「正本」の列の文書の書き方（wikilink、できないときのコードスパン）を rulebook と template に書き、良い例を道具が正しく読む形に直してある。
- `cbt-consistency`: sample に、抜けている突き合わせの行と、人の確認の記録の行を足し、rulebook の決まりとテスト方針の sample の関門に合わせてある。
- `cbt-test-code`: tag に書く文書 ID が短い ID であることと、下位の項目の書き方を、rulebook と recipe に書いてある（選択肢 A。道具と書式は変えない）。
- 「確定の後に直せること」のうち、template の「メモ / 将来課題」の扱いをそろえる件と、契約一覧の sample の `401`・`403` の件を、一緒に直してある。残りは直さず、理由を対応結果に書く。
- 直した表と例を、`specdojo test-docs` の道具で実際に読ませ、意図どおりに読まれることを確かめてある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
