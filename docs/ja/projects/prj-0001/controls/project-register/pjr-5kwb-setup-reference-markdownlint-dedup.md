---
specdojo:
  id: prj-0001:pjr-5kwb-setup-reference-markdownlint-dedup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-26T10:20:50Z"
  due_on: "2027-01-05"
  commit_type: docs
  commit_scope: reference
---

# PJR-5KWB 導入のコマンドリファレンスで、markdownlint の設定の扱いの説明を 1 か所にまとめる

## 1. 概要

既存の markdownlint の設定を残す条件の説明が 4 か所で繰り返され、採点で要修正になったため

## 2. 入力

- 2026-12-26 の採点（run id gd-redo13-1226）の command-reference-setup の重大な指摘 F001（score 93、needs-work）
- indie が 2026-12-26 に「この調子で自律的に進めてください」と任せた範囲で、オーケストレーターが起票した

## 3. 完了条件

- 既存の markdownlint の設定の扱い（`--force` でも残す。`init` が作ったままの `.markdownlint.yaml` だけを置き換える）の説明が、`config scaffold` の節の 1 か所にまとまっている。`config init`・`--slidev`・移行手順の後の説明は、そこへの短い案内になっている。
- まとめる前にあった事実（残す条件、置き換える条件、表示される案内、移行の手順）が落ちていない。落としたものがあれば、理由を対応結果に書いてある。
- 説明が実装の動きと合っていることを、実装かテストを読んで確かめてある。
- コマンドの説明・オプションの表・ほかの節の内容は変えない。見出しへのリンクが切れない。
- 英語版も同じ構成に直し、翻訳元のハッシュを更新してある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作って書く（無ければ「なし」）。
- 整形・markdownlint・翻訳元の検査を流す。全件のテストと lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 重複する説明と、実装の動きを確かめる | DEV  | open |      |
| 2   | 1 か所にまとめ、日英の文書をそろえる | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる           | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
