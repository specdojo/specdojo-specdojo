---
specdojo:
  id: prj-0001:pjr-yjh8-docs-dev-reload-product-repos
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T08:54:29Z"
---

# PJR-YJH8 文書サイトの dev で、別リポジトリのプロダクト文書の編集をその場で反映する

## 1. 概要

repos で宣言したプロダクト文書は起動時に 1 回写すだけで、編集・追加・削除が開発用の表示に反映されない。元のフォルダを監視して写す

## 2. 入力

- indie の依頼（2027-01-02）: 統括で `npm run docs:dev` を流すと、管理するすべての個別の project とプロダクトの文書を表示でき、編集がその場で反映されるようにする。0.24.0 に入れる
- 確かめた事実（cli の develop `1658529a`）: `packages/docs-site/.vitepress/mermaid-auto-generate.ts` が監視して `syncFile` で写すのは、自分のリポジトリの `docs/` だけ。`product-repos.ts` の取り込みは起動時だけ
- 次の項目（管理する project の文書の表示）が、同じ監視と写しの仕組みを使う

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
