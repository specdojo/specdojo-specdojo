---
specdojo:
  id: prj-0001:pjr-sqc0-coordinator-docs-dev
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T08:55:17Z"
  depends_on:
    - PJR-YJH8
---

# PJR-SQC0 統括の文書サイトの dev で、管理する全 project とプロダクトの文書を表示する

## 1. 概要

統括の project で docs:dev を流すと、coordinator.manages の project の文書と、それぞれの repos のプロダクト文書をまとめて表示し、編集をその場で反映する

## 2. 入力

- indie の依頼（2027-01-02）: 統括で `npm run docs:dev` を流すと、管理するすべての個別の project とプロダクトの文書を表示でき、編集がその場で反映されるようにする。0.24.0 に入れる
- specdojo-orchestrator が決めた前提: 表示するのは `dev` だけで、公開用の `build` には含めない（公開しないリポジトリの文書が公開物に混ざるのを防ぐため）
- `docs:dev` の script は、今は配る雛形に無い。統括の導入（`config scaffold --coordinator`）は起動用の script を `package.json` に足す
- 個別の project は、別のリポジトリにある場合と、同じリポジトリの別の作業ツリー（統合ブランチ）にある場合がある。後者の文書は、統括の作業ツリーからは見えない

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
