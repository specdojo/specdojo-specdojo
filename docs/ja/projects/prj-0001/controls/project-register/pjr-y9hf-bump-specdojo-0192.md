---
specdojo:
  id: prj-0001:pjr-y9hf-bump-specdojo-0192
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-22T23:19:59Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-NFEK
---

# PJR-Y9HF specdojo-specdojo の specdojo・docs-lint・docs-site を 0.19.2 の版に上げる

## 1. 概要

公開した specdojo 0.19.2・@specdojo/docs-lint 0.8.0・@specdojo/docs-site 0.12.2 を specdojo-specdojo に入れ、配布ファイルの差分も確かめる

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と `package-lock.json` で、`specdojo` が 0.19.2、`@specdojo/docs-lint` が 0.8.0、`@specdojo/docs-site` が 0.12.2 に解決する。
- `npx specdojo --version` が 0.19.2 を返す。
- `npx specdojo update --files-only` で配布ファイルの差分を確かめ、未編集の写しは新しい版に更新し、編集済みの写しは残すか取り込むかを 1 件ずつ対応結果に書いている。保護された設定の変更は、indie の承認を得てから反映する。
- `npm run lint:md`、`npx specdojo exec validate --project prj-0001`、文書サイトのビルドが通る。docs-lint 0.8.0 で新しく出た指摘は、直すか、理由を書いて残している。
- `package.json` は保護された設定のため、orchestrator が feature ブランチで直し、indie の承認を得て develop に取り込む。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
