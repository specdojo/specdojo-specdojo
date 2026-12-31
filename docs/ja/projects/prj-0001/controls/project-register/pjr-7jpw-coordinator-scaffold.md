---
specdojo:
  id: prj-0001:pjr-7jpw-coordinator-scaffold
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:34:13Z"
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-4QFT
---

# PJR-7JPW 統括の宣言・skill・権限設定・運用メモ・起動コマンドを置くコマンドを作る

## 1. 概要

統括の雛形はあるが置くコマンドが無く、手で写して書き換えている。統括の project に合わせて置けるようにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- 統括の project の宣言（`coordinator.manages` と、管理される側の `coordinated_by`）を、設定へ書ける。片方だけの宣言を残さない。
- 統括の skill・権限設定・運用メモ・起動 script を、統括の project の ID と `base_path` に合わせて置ける（仮の名前は `config scaffold --coordinator`）。手で書き換える箇所が残らない。
- 起動 script は、統括の skill と権限設定で起動する。Claude Code と Codex に対応し、対応していない provider は、理由を示して何も書かずに止める。
- 今あるファイルは上書きしない。`--force` のときだけ上書きする。
- 配った写しは、ほかの配布ファイルと同じように `.specdojo/distributed-files.json` に記録し、`update` と `orchestrator brief` の注意の対象にする。統括を使わない利用者には、足りないファイルとして出さない。
- 権限設定は、今の雛形の拒否の範囲を広げない。
- `--dry-run` で、書くファイルと設定の差分を示す。
- 一時のリポジトリで、置いた後に `coordinator collect` が、管理する 2 つ以上の project を読める結合テストがある。
- 既存のリポジトリは、設定を変えずに今の形のまま動く。
- ガイドとリファレンスは、日本語版と英語版の両方を直す。
- 保護された設定（`.agents/`・`.claude/`・`.specdojo/`・`package.json` など）は変えない。変更が要るときは、文案を個票の対応結果と報告の `handoff` に書く。
- 足した動きの単体テストと、必要な結合テストがある。全件のテストは親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。
- 迷った点は executor が決め、内容と理由を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
