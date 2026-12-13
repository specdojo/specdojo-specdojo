---
specdojo:
  id: prj-0001:pjr-ergc-same-project-id-across-repos
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T05:43:14Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-H9JD
    - PJR-5B42
  commit_type: fix
---

# PJR-ERGC 別のリポジトリに同じ ID の project があると、受信箱と参照で起票元を区別できない

## 1. 課題内容

別のリポジトリの prj-0001 から external_projects の別名で specdojo-specdojo の prj-0001 へ起票すると、origin_project が受け手と同じ ID のため記録されず受信箱に載らない。起票元の項目への --from・wikilink も受け手の項目として読まれる

## 2. 入力

- 2026-12-13 の確認（orchestrator がコードで確かめた）: cli:src/register/create-commands.ts は originProject が受け手の project ID と同じなら add event に `origin_project` を残さない。cli:src/register/inbox.ts の registerItemOriginProjects も受け手と同じ ID を起票元から外す。`derived_from` の `<project>`:PJR-XXXX も project ID だけで判定する
- 既存の設計の確認（2026-12-13）: PJR-5B42 は別名とローカルの project ID の重なりを設定の検証で止めるだけで、起票元と参照の区別は扱っていない。PJR-KGZY の同名 ID の曖昧さの拒否は repos で宣言したリポジトリの doc id が対象で、`external_projects` と手元の同じ名前の project は扱っていない。PJR-H9JD の `origin_project` は project ID だけを持つ
- 利用者の要望（2026-12-13、indie）: 受信箱と参照（--from・`derived_from`・wikilink）でも、2 つの prj-0001 を区別したい。区別の仕方（起票元のリポジトリの識別を記録するなど）は設計で決めてよい

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
