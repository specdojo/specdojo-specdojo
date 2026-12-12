---
specdojo:
  id: prj-0001:pjr-kcva-project-docs-site-published-docs-site
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-11T11:52:29Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-56GF
  commit_type: ci
---

# PJR-KCVA projects.specdojo.org の組み立てを公開版の docs-site へ切り替える

## 1. 概要

@specdojo/docs-site の次の版（SPECDOJO_DOCS_SCOPE を持つ版）の公開の後、publish-project-docs.yml の組み立てを cli の develop の docs-site（案 B）から公開版へ切り替える

## 2. 入力

- 手順は opr-docs-site-publishing の「docs-site の版の切り替え（案 B から公開版へ）」に従う
- 前提: @specdojo/docs-site の次の版が npm に公開されている（今の公開版 0.10.1 は `SPECDOJO_DOCS_SCOPE` を持たない）
- workflow と package.json は保護された設定。反映はオーケストレーターが利用者の承認のもとで行う

## 3. 完了条件

- specdojo-specdojo の `package.json` の devDependencies に `@specdojo/docs-site` の `^0.11.0` があり、lockfile が合っている。
- `.github/workflows/publish-project-docs.yml` から「Install the docs-site of specdojo-cli (develop)」の段が無くなり、組み立ての行が `npx --no-install specdojo-docs-site build .` になっている。D2 の導入は隣の specdojo-cli の `.devcontainer/install-d2.sh` のまま。先頭の案 B の注記を、公開版で組み立てる旨に直している。
- 利用者の承認を得て push した後、workflow を手動で実行して成功し、cli:opr-docs-site-publishing の「公開した後の確かめ」の 1〜3 が通る。未解決の wikilink の件数が切り替えの前の回と同じである。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
