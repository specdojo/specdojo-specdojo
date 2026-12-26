---
specdojo:
  id: prj-0001:pjr-dry5-slidev-option-deprecation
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
  registered_at: "2026-12-26T13:16:45Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-V0CG
  commit_type: feat
  commit_scope: init
---

# PJR-DRY5 Slidev を full から外し、--slidev を非推奨にしてガイドの手順に移す

## 1. 概要

full の構成から Slidev を外し、--slidev に非推奨の案内を出し、入れ方を型の活用ガイドに書く

## 2. 入力

- indie の決定（2026-12-26、PJR-V0CG）: 案 B。非推奨の間は --slidev の動きを変えない
- PJR-26KJ で、update は Slidev の拡張・Ollama・cron の 3 つがそろうと full と判定する形になった。この判定の見直しが要る
- PJR-KYX0 で、--slidev が足した依存を package-lock.json にも足す動きが入った。これは残す

## 3. 完了条件

- `full` の preset を選んでも、Slidev の依存・設定・エディターの拡張が入らない。`full` は `recommended` に Ollama 接続と cron を足した構成になり、画面の説明とコマンドリファレンスの表が合っている。
- `--slidev` は今までどおり動き、付けたときに、非推奨であることと、代わりの手順がどのガイドにあるかを表示する。廃止する版は「その後の版」とだけ書き、番号を決めない。
- 型（kata）の活用ガイドに、スライドを使う人が自分で入れる手順（依存、整形と検査の設定、エディターの拡張）がある。書いた手順の設定は、今 `--slidev` が作るものと同じ結果になる。
- 導入済みの環境の設定は変えない。前の版の `full`（Slidev あり）の環境を `update` が正しく判定し、Slidev を黙って外す差分を勧めない。新しい `full` の環境も正しく判定する。どちらもテストがある。
- 移行の注意の文案に、`full` を選んで Slidev を使っていた人がすることと、使っていない人が外したいときの方法を書いてある。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめる           | DEV  | open |      |
| 2   | preset・案内・判定・ガイドを直す（日英） | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる               | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
