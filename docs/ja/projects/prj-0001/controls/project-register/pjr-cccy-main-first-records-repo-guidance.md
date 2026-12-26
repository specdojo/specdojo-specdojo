---
specdojo:
  id: prj-0001:pjr-cccy-main-first-records-repo-guidance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-26T13:16:16Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-F7A7
  commit_type: feat
  commit_scope: init
---

# PJR-CCCY 記録用リポジトリを main で始め、統合ブランチを対話で作る案内に改める

## 1. 概要

README・Quick Start・案内・ブランチの標準を、main に土台を置き project ごとの develop を対話で作る形に合わせる

## 2. 入力

- indie の決定（2026-12-26、PJR-F7A7）: 案 B
- 公開前の PJR-6JDC の、develop で始めると設定に書く動きは残し、案内だけを変える
- main への最初の commit は利用者が行う。オーケストレーターは main に commit しない

## 3. 完了条件

- README・Quick Start・オンボーディングの案内（配布する skill の正本と写しを含む）が、`main` で始めて土台だけを利用者が commit し、`project/<project-id>/develop` をオーケストレーターとの対話で作る流れになっている。
- `main` で始めたとき、`init` の「次の手順」と `orchestrator brief` の案内が、最初の commit → 統合ブランチの作成 → 起票の順でつながる。commit が無い状態で失敗するコマンドを案内しない。
- `develop` で始めた場合に設定へ `integration_branch` を書く動きは残す。すでにある project の設定と、既定のブランチ名は変えない。
- Git ブランチ運用標準の「別リポジトリ構成のブランチ」が決定と合い、2 つ目の project を足すときの始め方（どこから分けるか）と、`develop` 1 本で運用しているリポジトリの扱いが書いてある。
- 使い捨てのリポジトリで、`main` での導入から起票の commit までを通すテストがある。1 つの記録用リポジトリに 2 つ目の project を足す場合も、1 つ目の途中の記録を含まずに始められることを確かめる。
- オーケストレーターが `main` に commit する案内になっていない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 今の動きと、案内・標準の書かれ方を確かめる | DEV  | open |      |
| 2   | 案内・標準・テストを決定に合わせる（日英） | DEV  | open |      |
| 3   | 検証し、対応結果にまとめる                 | DEV  | open |      |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
