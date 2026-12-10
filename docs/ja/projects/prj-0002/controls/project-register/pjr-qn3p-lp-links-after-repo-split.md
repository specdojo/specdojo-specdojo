---
specdojo:
  id: prj-0002:pjr-qn3p-lp-links-after-repo-split
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-10T14:26:42Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-1FEH
---

# PJR-QN3P LP の製品の文書と GitHub へのリンクを分割後の置き場へ向ける

## 1. 概要

specdojo-lp の src/lib/links.ts が、分割前の旧リポジトリの GitHub Pages（specdojo.github.io/specdojo）と GitHub（specdojo/specdojo）を指している。分割後の正しい置き場（docs.specdojo.org など）を確かめ、リンクを向け直す

## 2. 入力

- 2026-12-10 時点の specdojo-lp の src/lib/links.ts: githubUrl は <https://github.com/specdojo/specdojo>、docsBase は <https://specdojo.github.io/specdojo/ja/> で、quickStartUrl など 6 つの文書へのリンクが docsBase から作られる
- 2026-12-10 に確かめた応答: 旧の <https://specdojo.github.io/specdojo/ja/specdojo/guides/quick-start-guide.html> と <https://github.com/specdojo/specdojo> は 200 を返す。<https://docs.specdojo.org/ja/specdojo/guides/quick-start-guide.html> と <https://github.com/specdojo/specdojo-cli> も 200 を返す。旧リポジトリ specdojo/specdojo は凍結しており、旧の置き場の文書は更新されない
- 利用者の判断（2026-12-10）: 製品の文書は docs.specdojo.org に載る前提で、LP のリンクの置き場を確かめて直す todo を起票する。prj-0001 からの知らせ PJR-1FEH を読んだ際に気づいた
- 向け先（GitHub のリンクを specdojo-cli にするか、組織のページにするかなど）は、prj-0001 の分割の方針（PJR-S3PZ）と docs.specdojo.org の構成を確かめて決める。決められないときは `_UNDECIDED_` として残し、個票の対応結果に候補を書く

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
