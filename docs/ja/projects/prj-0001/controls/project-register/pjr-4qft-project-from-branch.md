---
specdojo:
  id: prj-0001:pjr-4qft-project-from-branch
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
  registered_at: "2026-12-31T07:32:39Z"
  derived_from:
    - PJR-T9Q7
---

# PJR-4QFT --project を省いたとき、今のブランチの名前から project を選ぶ

## 1. 概要

作業ツリーごとに current_project を直す手間と、指定し忘れて別の project を触る事故をなくす

## 2. 入力

- PJR-T9Q7 の「決定」と「設計の案」に従う。0.24.0 に入れる

## 3. 完了条件

- `--project` を省いたとき、対象の project を `--project`、`SPECDOJO_PROJECT`、今のブランチの名前、`current_project`、`projects` の先頭の順で選ぶ。
- ブランチの名前は、設定した `integration_branch` との一致を先に見る。次に `project/<project-id>/`・`feature/<project-id>/`・`exec/<project-id>-` で始まる形を見る。設定に宣言した project の ID だけを当て、`prj-0001` と `prj-00010` のような前方の一致で取り違えない。
- 2 つ以上の project が同じ `integration_branch` を使うとき（`develop` 1 本の構成）は、ブランチからは決めず、`current_project` へ進む。
- detached HEAD、Git のリポジトリでない場所、commit の無いブランチ、宣言の無い ID では、エラーにせず `current_project` へ進む。
- 選ぶ処理は 1 か所にまとまっていて、`--project` を受けるすべてのコマンドが同じ順で選ぶ。別の選び方をしている箇所が残っていれば、理由を個票に書く。
- 別のリポジトリや別の作業ツリーを読む処理では、呼び出し元ではなく、読む先のブランチで判定する。
- 今と対象が変わる利用者が気づけるよう、変更履歴の文案に「移行の注意」がある。
- 設定リファレンスの解決の順序の説明が、実装と合っている。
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
