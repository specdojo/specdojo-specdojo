---
specdojo:
  id: prj-0001:pjr-nk0h-command-reference-exec-readability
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
  registered_at: "2026-12-24T23:08:04Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: reference
---

# PJR-NK0H コマンドリファレンス（exec）の長い段落を分け、オプションを各コマンドの節で引けるようにする

## 1. 概要

exec run の --register の説明と exec validate の除外の条件が長い段落で読み取りにくく、ほかのコマンドのオプションが exec run の表に混ざっているため、事実を変えずに分ける

## 2. 入力

- 2026-12-25 の採点（90 点、要修正）で残った指摘 F005・F006・F007 を直す
- cli の変更は feature/post-0200-fixes-2 に入れる

## 3. 完了条件

- `command-reference-exec` の `exec run` の `--register` の段落を、項目の選択、対象の種類、実行場所の決まり方、merge と commit、統合後の review、並列の指定に分け、箇条書きか小さな表で引けるようにしてある。
- `exec validate` の、欠落の扱いと除外の条件の長い文を、モードごとの扱いと除外の条件に分け、何がエラー・警告・対象外になるかを表か箇条書きで引ける。
- `exec run` の主要オプションの表にある、`exec release`・`exec unblock` など別のコマンドだけのオプションを、各コマンドの節へ移してある。`exec run` と共通のものは表に残し、重複させない。
- 書いてある事実は変えない。分けた後に、元の文にあった条件・既定値・終了コードがすべて残っていることを確かめ、確かめ方と件数を対応結果に書く。実装と違う記述に気づいたときは、`cli:src/exec/` と `specdojo exec <コマンド> --help` で確かめて直し、直した所を書く。
- 実装と `status` は変えない。ほかの文書からこの文書の見出しを参照している所は、切れないように合わせる。
- 英語版の同じ箇所も直し、`index stale-translations` で古い翻訳が 0 件になる。
- `CHANGELOG.md` は変えず、書く必要があれば対応結果の「CHANGELOG に書く事項」に文案を書く。
- 変えた範囲の整形・lint と、文書のテスト（`test:docs`）が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 直す文書: [[specdojo:command-reference-exec]]
- 指摘の元の採点: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
