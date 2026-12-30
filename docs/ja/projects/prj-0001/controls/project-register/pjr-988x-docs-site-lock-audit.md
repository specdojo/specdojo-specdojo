---
specdojo:
  id: prj-0001:pjr-988x-docs-site-lock-audit
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2026-12-30T14:00:49Z"
  due_on: null
  completed_at: "2026-12-30T14:28:29Z"
  conclusion: docs-site の es-toolkit と minimatch を修正版に上げ、警告を 0 件にした
  derived_from:
    - PJR-24MP
---

# PJR-988X docs-site の固定された依存の警告 2 件を、修正済みの版に上げる

## 1. 概要

es-toolkit（high）と minimatch（moderate）の古い版が、開発と文書サイトの組み立てに残っているため

## 2. 入力

- 警告は <https://github.com/advisories/GHSA-mc5p-3gj7-h877> と <https://github.com/advisories/GHSA-p9q2-3w37-w9wr>。利用者が新しく入れると修正済みの版が入る（2026-12-30 に確かめた）
- lock は保護された設定のため、オーケストレーターが行う

## 3. 完了条件

- docs-site の lock の `es-toolkit` が 1.53.1 以上、`minimatch` が 11.0.25 以上になり、`npm audit --omit=dev` の警告が 0 件になっている
- 開発用サーバーの起動、Mermaid の図の生成、本番用の組み立てが通る
- 検査とテストの全体を流し、結果を書いている

## 4. 作業内容

| No  | 作業                              | 担当 | 状態 | メモ |
| --- | --------------------------------- | ---- | ---- | ---- |
| 1   | lock を上げ、起動と組み立てを試す | PM   | done | -    |

## 5. 対応結果

`docs-site` の lock で、`es-toolkit` を 1.54.0、`minimatch` を 11.0.31 に上げた（`cli` の `0246005d`）。0.23.3 用の手元のブランチに入れた。

- `npm audit` の警告は 0 件になった。
- 本番用の組み立て（1,125 ページ、Mermaid の図 199 件）と、開発用サーバーの起動を確かめた。
- `check:release` は成功した（静的な検査 11 段、自動テスト 11,873 件）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
