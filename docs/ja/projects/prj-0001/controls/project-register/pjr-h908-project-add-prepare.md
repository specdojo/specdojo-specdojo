---
specdojo:
  id: prj-0001:pjr-h908-project-add-prepare
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-31T07:33:27Z"
  block_reason: "executor validation failed or not run: npm run validate:history-links"
  derived_from:
    - PJR-T9Q7
  depends_on:
    - PJR-4QFT
---

# PJR-H908 すでにある設定に project を足し、統合ブランチ・作業ツリー・登録簿を用意するコマンドを作る

## 1. 概要

config init は設定に無い project を指定すると止まるため、2 つ目以降の project を手で足している。足す操作と用意をコマンドにする

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- すでにある設定へ project を 1 つ足せる（仮の名前は `project add --project <id> --name <name>`）。登録簿などの置き場は `config init --project` と同じ既定にする。ID の重複は、何も書かずに止める。
- 変更対象のリポジトリの名前・パス・統合先を渡せる。パスの実在と、統合先のブランチの有無を、書く前に確かめる。
- ID が同じ設定の `external_projects` の先の project と重なるときは、commit の `Refs` が紛れることを警告する。見えないリポジトリとの重なりは調べない。
- 足した project の用意を続けて行える（仮の名前は `project prepare --project <id>`）。統合ブランチ、作業ツリー、人の名簿、登録簿を作る。`sync` が有効なら、送信と `register branch-push` は行わず、次にすることとして示す。
- 用意は、済んだものを飛ばす。途中で失敗しても、流し直して続きから終えられる。今あるファイル・ブランチ・作業ツリーを上書きしない。
- 統合ブランチは `main` から分ける。`main` が無いときは `orchestrator brief` の段階 1 と同じ判断にする。作業ツリーの既定の置き場は `<repo>-<project-id>` で、作るかどうかと置き場を選べる。
- 設定は今のブランチに書くだけにし、commit も push もしない。`main` の設定を直す手順（`main` から切ったブランチで直し、利用者が取り込む）をガイドに書く。
- どちらも `--dry-run` で、書くファイルと作るブランチ・作業ツリーを示す。終了コードと出力を、コマンドリファレンスに書く。
- 一時のリポジトリで 3 つの project を足し、それぞれの作業ツリーで、`--project` を付けずに起票できる結合テストがある。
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
