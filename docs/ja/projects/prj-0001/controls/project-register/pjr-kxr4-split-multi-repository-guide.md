---
specdojo:
  id: prj-0001:pjr-kxr4-split-multi-repository-guide
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:24:52Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-VD9B
---

# PJR-KXR4 複数リポジトリの運用ガイドを、文書構成ガイドから分ける

## 1. 概要

文書の配置の説明と、統合・障害の手順では、読む人と場面が違うため分ける

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 分割する

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`（複数リポジトリの運用ガイド）を新しく作り、`docs-structure-guide` の「別リポジトリ構成」の章のうち「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」を移している。「現行実装の境界」と「設定・hook・CI の分担」は、運用の内容なら移し、配置の内容なら残し、分けた理由を対応結果に書く。規則・手順の意味は変えず、抜けがない。
- `docs-structure-guide` には、採用条件・レイアウト・文書の配置と、新しいガイドへの参照を残す。
- 移した章を指す参照（`branch-workflow-guide`・`exec-operation-guide`・`exec-worktree-guide`・`specdojo-config-reference`・`command-reference`・標準・設計書・`src` の文言とテスト）を、新しいガイドへ直している。
- 新しいガイドが `guide-authoring-standard` の構成に沿い、`status` は `draft` とする。文書の一覧（サイトのサイドバーの設定が要る場合はそれも）と、プロジェクトの `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml` に、ほかのガイドと同じ形で載せている。
- 移すのに要らない書き直しはしない。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
