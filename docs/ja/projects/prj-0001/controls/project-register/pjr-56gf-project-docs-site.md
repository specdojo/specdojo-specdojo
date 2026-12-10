---
specdojo:
  id: prj-0001:pjr-56gf-project-docs-site
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T12:13:06Z"
  due_on: "2026-12-17"
---

# PJR-56GF specdojo-specdojo から project の文書のサイトを公開する

## 1. 概要

分割の後、prj-0001・prj-0002 の文書は docs.specdojo.org に載らず、GitHub のページへのリンクでは図・wikilink・表が描画されない。公開済みの @specdojo/docs-site を使い、specdojo-specdojo の GitHub Pages に prj-0001 と prj-0002 の文書を 1 つのサイトとして組み立て、projects.specdojo.org で公開する

## 2. 入力

- 利用者の判断（2026-12-10）: 案 C。製品の文書（docs.specdojo.org）と project の記録を分けたまま、project の文書を別のサイトで描画して読めるようにする。prj-0002 もこのサイトに載せる
- 推奨どおりに決めたこと（2026-12-10）: URL は projects.specdojo.org（DNS の設定は利用者が行う）。公開のきっかけは project/prj-0001/develop・project/prj-0002/develop への push とし、続けて流れた分は 1 回にまとめる（concurrency）
- 組み立ての前に、git の管理外の生成物（register build・yaml-pages build）を作る（PJR-G24N で docs.specdojo.org の deploy に入れた段と同じ考え方）。prj-0001 は数千の文書があり、docs.specdojo.org の組み立てでは 8 GB のヒープが要った（PJR-2SRR）
- 製品の文書への wikilink は docs.specdojo.org の URL にする。prj-0002 の LP の製品の文書（specdojo-lp、PJR-FZQA）を載せるかも決める
- 分割の方針: PJR-DK3Q（案 E）、PJR-W008（公開サイトと配布物を分けた形）。今は docs.specdojo.org の上のメニューのプロジェクトの入口が prj-0001 の prj-overview の GitHub のページを指す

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
